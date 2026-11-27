import { getAllData } from "@/lib/getData";
import PictureCard from "./PictureCard";
import Link from "next/link";
import { Button } from "@heroui/react";

const TopGenerations =async () => {
   const data=await getAllData()
    const topPics=data.slice(0,8)
    console.log(topPics);
    return (
        <div >
            <h1 className="text-3xl font-semibold text-center my-10 ">Top Generated Photos</h1>

           <div className="grid grid-cols-4 gap-5 my-10">
             {
                topPics.map(img=><PictureCard key={img.id} img={img}></PictureCard>)
            }
           </div>
           <div className="flex justify-center items-center">
            <Link className="" href={'/pictures'}><Button>View All</Button></Link>
           </div>

        </div>
    );
};

export default TopGenerations;