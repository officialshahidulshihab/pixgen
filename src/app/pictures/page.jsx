import PictureCard from '@/components/PictureCard';
import { getAllData } from '@/lib/getData';
import React from 'react';

const PicturesPage =async () => {
    const data=await getAllData()
    return (
        <div>
            <h1 className='text-3xl font-bold my-10'>All Generated Pictures</h1>

            <div className='grid grid-cols-4 gap-5 my-10'>
                {
                    data.map(img=><PictureCard key={img.id} img={img} ></PictureCard>)
                }
            </div>
        </div>
    );
};

export default PicturesPage;