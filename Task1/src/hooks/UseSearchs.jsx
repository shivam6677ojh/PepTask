import { useState, useEffect } from "react";

const useSearchs = (data, searchTerm) => {
    const [filteredData, setFilteredData] = useState(data);

    useEffect(() => {
        const results = data.filter((item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

        setFilteredData(results);
    }, [searchTerm, data]);

    return filteredData;
};

export default useSearchs;
