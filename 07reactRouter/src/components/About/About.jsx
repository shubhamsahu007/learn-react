import React from 'react'

function  About() {
  return (
    <div className='flex justify-center items-center m-20 p-20  bg-gray-300'>
      
      <div className='overflow-hidden  w-full '>
         <img className='rounded-2xl md:max-w-sm
         transition-transform duration-300 hover:scale-110' 
         src="https://i.pinimg.com/736x/c8/08/4a/c8084ab3a075a0a58406b893e6d80792.jpg" alt="" />
      </div>


       <div className='flex flex-col items-center text-lg  m-10'>
        <h2 className='text-2xl font-bold leading-relaxed'>React development</h2>
        <p >Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores magnam, consectetur recusandae molestiae illum quam nobis aspernatur expedita voluptates tenetur eligendi beatae
           cupiditate placeat iure consequatur quas ex omnis! Temporibus laborum inventore ad facilis.</p>
       </div>

    </div>
  )
}

export default About
