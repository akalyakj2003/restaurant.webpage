import React from 'react';

const Seven = () => {
    const food =[
        {
            img:"https://preview.colorlib.com/theme/allfood/assets/img/gallery/blog1.png",
            date:"23 Dec, 2020",
            name:"Eating Becomes Addiction"
        },

         {
            img:"https://preview.colorlib.com/theme/allfood/assets/img/gallery/blog2.png",
            date:"23 Dec, 2020",
            name:"Eating Becomes Addiction"
        },

         {
            img:"https://preview.colorlib.com/theme/allfood/assets/img/gallery/blog3.png",
            date:"23 Dec, 2020",
            name:"Eating Becomes Addiction"
        } 

    ]
  return (
    <div>
      <div>
        <div>
        <p className='text-orange-500 text-center font-semibold md:mt-10 mt-7'>Our New Blog News</p>
        <p className='md:text-5xl font-semibold text-center md:mt-5 mt-2'>Our Recent News</p>
        </div>
        <div className='flex justify-center items-center'>
        <div className='md:grid md:grid-cols-3 md:mt-20 mt-9 space-y-10 md:gap-5'>
         {food.map((food)=>{
            return(
                <div>
                    <img src={food.img}></img>
                   <div className="absolute bg-white rounded-lg md:-mt-16 -mt-8 md:p-6 p-4 md:ml-4 ml-2 transition-colors duration-300 hover:bg-orange-500 hover:text-white">
                    <p className="text-gray-600">{food.date}</p>
                    <p className="font-bold text-lg mt-2">{food.name}</p>
                   </div>

                    </div>
            )
         }
        )}
        </div>
        </div>
      </div>
    </div>
  );
}

export default Seven;
