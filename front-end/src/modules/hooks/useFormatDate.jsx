export const useFormatDate = () => {
    const formatDate = (dateInput) => {
        const date = new Date(dateInput);

        // return date.toLocaleString('en-US', { timeZone: 'UTC',  hour12: true });

        const months = ["January","February","March","April","May","June","July","August",
            "September","October","November","December"];
        
        const year = date.getFullYear()
        const month = date.getMonth()
        const day = date.getDate()

        const hours = (date.getHours() % 12) || 12
        const minutes = date.getMinutes() <= 9 ?  `0${date.getMinutes()}` : date.getMinutes()
        const AmOrPm = date.getHours() <= 12 ? 'AM' : 'PM' 

        return `${months[month]} ${day}, ${year} @ ${hours}:${minutes} ${AmOrPm}`
    };

    return { formatDate };
};
