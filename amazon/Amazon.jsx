import React from "react";
import { useState } from 'react'
import decoration from '../assets/decoration.jpg'
import furniture from '../assets/furniture.jpg'
import headphone from '../assets/headphone.jpg'
import iphone from '../assets/iphone.jpg'

import watch from '../assets/watch.jpg'
import tumbles from '../assets/tumbles.jpg'



import bike from '../assets/bike.jpg'

import '../App.css';
import Home from "./Home";
import Cartsection from "./Cartsection";
import Wishlistsection from "./Wishlistsection";
function Amazon(){
    const [photos,setPhotos]=useState([
        {id:1 ,img:bike},{id:2,img:decoration},{id: 3 ,img: furniture },
        {id: 4 ,img: headphone }, {id: 5 ,img: iphone }, {id: 6 ,img: tumbles },
        {id: 7 ,img: watch }
      ])
    
      const [cart,setCart]=useState([])
      const [wishlist,setWishlist]=useState([]) 
      const [activePage, setActivePage] = useState("");
      
      const addCart=(e)=>{
        const exists = cart.some((c) => c.id === e.id);
        if (!exists){
            setCart([...cart,e])
            
        }
        
        
        
      }
      const addWish=(e)=>{
        const exists = wishlist.some((w) => w.id === e.id);
        if (!exists){
            setWishlist([...wishlist,e])
        }
        
    
      }
      const delCart=(e)=>{
         
        let newcart=cart.filter(c1=>(c1.id!=e.id))
        setCart(newcart)
        console.log(e)
    
      }
      const delWish=(e)=>{
         
        let newWish=wishlist.filter(w1=>(w1.id!=e.id))
        setWishlist(newWish)
        console.log(e)
    
      }

    return(
        <>
         
        <div className="space-y-3">
        <div className="bg-blue-500 text-3xl pl-130 space-x-3 " >
            <button  onClick={()=>{setActivePage("home")}}>Home  </button>
            <button onClick={()=>{setActivePage("cart")}}>  Cart  </button> 
            <button onClick={()=>{setActivePage("wish")}}>WishList </button>
        </div>

        {activePage == "home" && (
        <>
          <h1 className="bg-blue-500 text-3xl pl-130">Home</h1>
          <Home photos={photos} addCart={addCart} addWish={addWish} cart={cart} wishlist={wishlist}/>
        </>
        )}

        {activePage =="cart" &&(<>
        <h1 className="bg-blue-500 text-3xl pl-130">Cart</h1>
        <Cartsection cart={cart} delCart={delCart}/>
        </>
        )
        }  
        {activePage=="wish" && (
        <>
        <h1 className="bg-blue-500 text-3xl pl-130">WishList</h1>
        <Wishlistsection wishlist={wishlist} delWish={delWish}/>
        </>
        )}     
        
        </div>
        </>
    )
}
export default Amazon