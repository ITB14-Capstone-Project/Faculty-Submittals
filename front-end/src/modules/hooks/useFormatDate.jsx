export const useFormatDate = () => {

    const formatDate = (dateInput) =>{
        const date = new Date(dateInput);

        return date.toLocaleString();
    }

    return{ formatDate }
}