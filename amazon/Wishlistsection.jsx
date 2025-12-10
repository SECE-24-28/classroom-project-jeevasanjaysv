import React from "react";
function Wishlistsection({wishlist,delWish}){
    return(
        <>

          <div>
          
           <div className='flex space-x-2'>
             {
              wishlist.map((e)=>(
                <div key={e.id} className="flex flex-col items-center justify-between w-[200px] border p-2"> 
                  <img key={e.id} src={e.img} width={150} height={100} />
                  <button onClick={()=>{delWish(e)}}> Remove</button>
                  
                </div>
              ))}
    
           </div>
    
        </div>  
        </>
    )
}
export default Wishlistsection