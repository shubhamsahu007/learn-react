import { useState, useEffect } from "react";

export default function useCurrencyInfo(currency) {

    const [data,setData] = useState({}) 

        useEffect(() => {
            fetch(
                `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
            )
                .then((res) => {
                    if (!res.ok) {
                        throw new Error("API Error");
                    }
                    return res.json();
                })
                .then((res) => setData(res[currency]))
                .catch((err) => console.log(err));
        }, [currency]);
    console.log(data);
    return data;
}