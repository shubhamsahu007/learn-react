import { useState, useEffect } from "react";

export default function useCurrencyInfo(currency) {
    let [data, setData] = useState({})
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
    }, [currency]); // we need to fetch the data when we change the currency from the url means hame kab chahiye currency ki info jab url 
    // me currency change ho like usd or inr  .so islye currency ko dependency banaya 

    return data;
}