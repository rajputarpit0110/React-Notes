import { useEffect , useState } from "react";

export default function useCurrencyInfo(currency){
    const [data , setData] = useState({});
    useEffect(()=>{
        fetch(`https://apilayer.net/api/live?access_key=585719c71d817ab0afeb7aaa7f63d6a6&currencies=inr&source=USD&format=1`)
        .then((res)=>res.json())
        .then((res)=>setData(res))
        console.log(data)
    },[currency])
    console.log(data)
    return data
}