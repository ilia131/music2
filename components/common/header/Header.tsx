"use client";

import { Search } from "lucide-react";
import { useState , Fragment, useEffect } from "react";
import Image from "next/image";
import images from "@/app/assert";
import Link from "next/link";

import { useRouter} from "next/navigation";

export default function Header() {
     const router = useRouter();
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setValue(q);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };


 
  return (
    <Fragment >
    
           <nav className="w-full h-14 flex items-center pl-7   justify-between pr-8">
            <div className=" w-1/3" >
             <Image width={116.98} height={32} src={images.spotifypng} alt="logo"
             
             />
            </div>
             <div className=" h-12 flex gap-2 items-center mt-2 w-1/3 max-w-lg  justify-center">
                <div className="w-118.5 h-12 flex gap-1 items-center rounded-4xl  bg-[#1F1F1F] px-3">
                <Search size={24} className="text-zinc-400 mr-2" />
                <input
                      type="text"
                      placeholder="What Do you want to play?"
                      value={value}
                      onChange={handleChange}
                      className="
                      h-12 
                      outline-none text-sm w-full text-white placeholder:text-zinc-400"
                    />
                </div>
             </div>
             <div className="flex gap-8 w-1/3  justify-end" >
             <div className="flex gap-2 items-center h-16 pt-8.5 justify-end">
                <Link href={'*'}  
                 className=" text-[15.4px] w-[67.02px] h-12 text-[#B3B3B3] font-semibold"
                 >
                  Permium
                </Link>
                <Link href={'*'}  
                 className="text-[15.4px] w-[61.42px] h-12 text-[#B3B3B3] font-semibold"
                 >
                  Support 
                </Link>
                <Link href={'*'}  
                 className="text-[15.4px] w-[61.42px] h-12 text-[#B3B3B3] font-semibold"
                 >
                  Download
                </Link>
             </div>
             <div className="flex justify-center items-center h-16 gap-1 pt-2">
              <Link
                href="*"
                className="w-[72.02px] 
                h-12 flex items-center 
                font-bold
                justify-start text-[13.6px] text-[#B3B3B3] "
              >
                Sign Up
              </Link>

              <div className="flex items-center gap-4 mt-1">
                <button className="bg-white hover:bg-green-600 text-black px-8 py-3.5 rounded-full text-md font-semibold">
                  Login
                </button>
              </div>
            </div>
            </div>
           </nav>
      
    </Fragment>
  );
}
/* <header className="w-full bg-zinc-950 text-white px-6 py-2 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-4">
        <Home size={28} className="text-white hover:text-green-500 cursor-pointer" />
        <h1 className="text-xl font-bold">MySpotify</h1>
      </div>

      <div className="flex items-center bg-zinc-800 rounded-full px-4 py-3 w-1/2 max-w-lg">
        <Search size={18} className="text-zinc-400 mr-2" />
        <input
          type="text"
          placeholder="Search for songs, artists, playlists..."
          value={query}
          onChange={handleSearch}
          className="bg-transparent outline-none text-sm w-full text-white placeholder:text-zinc-400"
        />
      </div>

      {/* Right: User / Login */
    //   <div className="flex items-center gap-4 mt-1">
    //     <User size={28} className="text-white hover:text-green-500 cursor-pointer" />
    //     <button className="bg-white hover:bg-green-600 text-black
        
    //     px-8 py-3 rounded-full text-md font-semibold">
    //       Login
    //     </button>
    //   </div>
    // </header> 