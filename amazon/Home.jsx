import React from "react";
function Home({photos,addCart,addWish,cart,wishlist}){
    return(
        <>

          <div className='flex space-x-2' >
             {photos.map((e)=>(
               <div key={e.id} className="flex flex-col items-center justify-between w-[200px] border p-2" > 
               <img key={e.id} src={e.img} width={150} height={100} />
               <button  onClick={()=>{addCart(e)}}>  {cart.some(c => c.id === e.id) ? "Added" : "Add to Cart"} </button>
               <button onClick={()=>{addWish(e)}} > {wishlist.some(w => w.id === e.id) ? "Added" : "Add to WishList"} </button>
          </div>
          ))}
          
          </div>
        </>
    )
}
export default Home