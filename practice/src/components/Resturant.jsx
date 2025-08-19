import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

import useResturant from "../utils/useResturant";

const Resturant = () => {
    const {id} = useParams();
    const resturantData = useResturant(id);
    
    return  resturantData.length == 0 ? (<div className="resturant-menu">
             <ul>
                {
                    Array(10).fill("").map((menu) => {
                        return <li>{menu?.card?.info?.name}</li>
                    })
                }
            </ul>
        
        
         </div> ) : (
        <div className="resturant-menu">
            <h1>Resturnat Menu {id}</h1>
            <p>Menu</p>
            <ul>
                {
                    resturantData.map((menu) => {
                        return <li>{menu.card.info.name}</li>
                    })
                }
            </ul>
        </div>
    )
    
}

export default Resturant;