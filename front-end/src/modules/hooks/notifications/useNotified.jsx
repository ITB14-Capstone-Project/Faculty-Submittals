import { useState, useEffect } from "react";
import axios from "axios";

export const useNotified = () => {
    const [notificationLoading, setnotificationLoading] = useState(false);
    const [notificationError, setnotificationError] = useState(null);

    const notified = async () =>{
        setnotificationLoading(true)
        const res = await axios.post('')

    } 

    return { notified , notificationLoading , notificationError }
}