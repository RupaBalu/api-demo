import { useEffect, useState } from "react";

const useFetch = (url) => {

    const [data, setData] = useState([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch(url)
            .then(response => {
                if(response.ok){
                    return response.json();
                }else{
                    throw new Error("Error!")
                }
             })
            .then((data) => setData(data))
            .catch((error) => setError(true))
    }, [url])

    return { data, error };

}

export default useFetch;