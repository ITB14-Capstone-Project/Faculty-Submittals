export const useManageReminders = () => {

    const getReminders = async (formData) => {

        const res = await fetch('http://127.0.0.1:8000/api/admin/createReminder',{
            method:"POST", 
                headers:{
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
            },
            body:JSON.stringify(),
        });

        const data = await res.json();

        if(!res.ok){
            
            switch(res.status){
                case data.message.attachedFile:
                    const attachedFile = JSON.stringify(data.message.attachedFile);
                    alert(attachedFile.substring(2, attachedFile.length-2));
                break;

                case data.message.email:
                    const email = JSON.stringify(data.message.email);
                    alert(email.substring(2, email.length-2));
                break;

                case data.message.requiredFilename:
                    const requiredFilename = JSON.stringify(data.message.requiredFilename);
                    alert(requiredFilename.substring(2, requiredFilename.length-2));
                break;

                case data.message.postedDate:
                    const postedDate = JSON.stringify(data.message.postedDate);
                    alert(postedDate.substring(2, postedDate.length-2));
                break;

                case data.message.assignedBy:
                    const assignedBy = JSON.stringify(data.message.assignedBy);
                    alert(assignedBy.substring(2, assignedBy.length-2));
                break;

                case data.message.document:
                    const document = JSON.stringify(data.message.document);
                    alert(document.substring(2, document.length-2));
                break;

                case data.message.duedate:
                    const duedate = JSON.stringify(data.message.duedate);
                    alert(duedate.substring(2, duedate.length-2));
                break;

                default:''
                    break;

            }
        }
    }

    return{ getReminders }
}