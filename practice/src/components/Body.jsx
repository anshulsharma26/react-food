import { useEffect, useState } from "react";
import { cloudinaryImageLink} from "./constant";
import { Link } from "react-router-dom";

const Body = () => {
    // let searchText = "KFC"
    const [searchText,setSearchText] = useState("KFC");
    // const [allresturantData,setAllResturantData] = useState([]);
    const [filterResturantData,setfilterResturantData] = useState([]);
    useEffect(()=>{
        getResturantList();
    },[])

    async function getResturantList() {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6691565&lng=77.45375779999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        setfilterResturantData(json.data["cards"][1]["card"]["card"]["gridElements"]["infoWithStyle"]["restaurants"])
    }

    console.log("render");
    return filterResturantData.length == 0 ?  (<div>
            {/* <div className="search-input">
                <input className="border" type="text" placeholder="search" value={searchText} onChange={(e) => {
                    setSearchText(e.target.value)
                }}/> &nbsp;
                <button className="border"
                    onClick={
                        (e) => {
                            const data = filterResturant(allresturantData,searchText);
                            setfilterResturantData(data);
                        }
                    }
                >
                    search- {searchText}
                </button>
            </div> */}
            <div className="resturant-body">
                {
                    Array(18).fill("").map((resturant,index) => {
                        return <div key={index} className="shimmer-card">
                            {/* <img src={cloudinaryImageLink + resturant.info.cloudinaryImageId} />
                            <h3 className="text-2xl">{resturant.info.name}</h3>
                            <h4>⭐{resturant.info.avgRatingString} | {resturant.info.sla.slaString}</h4> */}
                        </div>

                    })
                }
            </div>
        </div>) :  (
        <div>
            <div className="search-input">
                <input className="border" type="text" placeholder="search" value={searchText} onChange={(e) => {
                    setSearchText(e.target.value)
                }}/> &nbsp;
                <button className="border"
                    onClick={
                        (e) => {
                            const data = filterResturant(allresturantData,searchText);
                            setfilterResturantData(data);
                        }
                    }
                >
                    search- {searchText}
                </button>
            </div>
            <div className="resturant-body">
                {
                    filterResturantData.map((resturant) => {
                        return <Link to={"/resturant/"+resturant.info.id} key={resturant.info.id}>
                            <div key={resturant.info.id} className="resturant-card">
                                <img src={cloudinaryImageLink + resturant.info.cloudinaryImageId} />
                                <h3 className="text-2xl">{resturant.info.name}</h3>
                                <h4>⭐{resturant.info.avgRatingString} | {resturant.info.sla.slaString}</h4>
                            </div>
                        </Link> 

                    })
                }
            </div>
        </div>
    )
}
function filterResturant(data,filterValue){
    debugger
    return data.filter( resturant => resturant.info.name.toLowerCase().includes(filterValue.toLowerCase()))
}

export default Body;