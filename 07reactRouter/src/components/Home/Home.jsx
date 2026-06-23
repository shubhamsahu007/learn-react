import React from "react";
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl ">
      <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2  sm:py-16 border border-amber-500">
        <div className="relative z-10 max-w-7xl px-4 pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8  ">
          <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto ">
            
            
            <h2 className="text-4xl font-bold sm:text-5xl text-white ">
              RIO DE
              <span className="hidden sm:block text-4xl">J A N E R I O</span>
            </h2>

            <Link 
            to="/"
            className='inline-flex bg-amber-500 text-white rounded-lg text-2xl p-2  hover:opacity-75'

            >
                <svg
                className="h-8 mx-1"

                xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>
             start now
            </Link>
          </div>
        </div>

        <div className="absolute  inset-0 w-ful h-full ">
            
            <img className="w-full h-full object-cover" 
            src="https://i.pinimg.com/736x/80/bb/ac/80bbac0f2981e85796dffaf11b100e15.jpg"
            alt="Mountain"/>
         
        </div>

         
        
      </aside>

     
     <div className="flex flex-col md:flex-row items-center gap-8 m-4 p-6
      md:m-20 md:p-20 border border-rose-950 bg-amber-50 rounded-3xl shadow-2xl
                      hover:translate-y-2 hover:shadow-3xl transition-all duration-300">


          <div className="overflow-hidden rounded-2xl">

             <img className="w-full md:max-w-sm
              transition-transform duration-500 hover:scale-110 "
                 src="https://i.pinimg.com/736x/47/79/75/477975000175d59a8c00c910320ad1ca.jpg" alt="" />
       
            </div>              
     


       <div  className="flex  flex-col  text-center  p-5 ">
          <h1 className="text-5xl font-bold text-rose-900 mb-6">
            Adventure
            </h1>
          
          <p className="text-lg text-gray-700 leading-relaxed">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Obcaecati aliquam neque sint esse. Maiores magni iure accusamus
             quos incidunt hic error nemo, officia, totam eius est labore fugit, 
             harum dolores ipsam quis eligendi facere?</p>
       </div>
       


     </div>

      
    </div>
  );
}

export default Home;
