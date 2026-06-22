import { useEffect, useState } from "react"


export default function useCurrencyInfo(currency) {
    const url=`https://open.er-api.com/v6/latest/${currency}`
    const [data, setData] = useState({});
    useEffect(() => {
        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(
                    `Request failed : ${response.status}`
                    )
                
                }
                return response.json();
            })
            .then((data) => {
                setData(data.rates)
            })
            .catch((err) => {
                console.error(err);
            })
        
    }, [currency])
    return data;
    
}