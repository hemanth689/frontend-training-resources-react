import axios from "axios";
import { useState, useEffect } from "react";

export default function useFetchUsers(apiUrl) {
    const [users, setUsers] = useState([]);
    useEffect(() => {
      axios.get(`${apiUrl}/users`)
        .then((response) => setUsers(response.data))
        .catch((error) => console.error("Error Fetching Users:", error));
    }, [apiUrl]);
    return users;
}