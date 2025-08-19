import { useEffect, useState } from "react"
const useResturant = (id) => {
    console.log("render");
    const [resturantData, setResturantData] = useState([]);
    useEffect(() => {
        getResturantData(id)
    },[])
    return resturantData;
    async function getResturantData(id) {
        const resturantAPIData = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6691565&lng=77.45375779999999&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`)
        const json = await resturantAPIData.json();
        setResturantData(json.data["cards"][4]["groupedCard"]["cardGroupMap"]["REGULAR"]["cards"]["2"]["card"]["card"]["itemCards"]);
    }
}



export default useResturant;