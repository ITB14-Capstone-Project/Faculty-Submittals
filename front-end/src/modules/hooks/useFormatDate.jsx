export const useFormatDate = () => {
    const formatDate = (dateInput) => {
        const date = new Date(dateInput);

        return date.toLocaleString('en-US', { timeZone: 'UTC',  hour12: true });
    };

    return { formatDate };
};
