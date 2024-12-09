import Swal from 'sweetalert2';

export const useConfirmation = () => {


  const showConfirmationDialog = async ({
    title,
    text,
    icon = 'info',
    confirmButtonText = 'Yes',
    cancelButtonText = 'Cancel',
    confirmButtonColor = '#3085d6',
    cancelButtonColor = '#d33',
    successTitle,
    successText,
  }) => {
    const result = await Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonColor,
      cancelButtonColor,
      confirmButtonText,
      cancelButtonText,
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: successTitle,
        text: successText,
        icon: 'success',
      });
      
      return true;
    }
    
    return false;
  };


  const showSubmittalsDialog = async ({
    title,
    text,
    icon = 'info',
    confirmButtonText = 'Yes',
    cancelButtonText = 'Cancel',
    confirmButtonColor = '#3085d6',
    cancelButtonColor = '#d33',
  }) => {
    const result = await Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonColor,
      cancelButtonColor,
      confirmButtonText,
      cancelButtonText,
    });

    if (result.isConfirmed) {      
      return true;
    }
    
    return false;
  };

  const showApproveConfirmation = async () => {
    return await showConfirmationDialog({
      title: "Are you sure?",
      text: "Approve the document.",
      confirmButtonText: "Yes, Approve!",
      successTitle: "Successfully Approved!",
      successText: "Your document has been approved.",
    });
  };

  const showResubmitConfirmation = async () => {
    return await showConfirmationDialog({
      title: "Are you sure?",
      text: "Resubmit the document.",
      confirmButtonText: "Yes, Resubmit!",
      successTitle: "Document Resubmitted!",
      successText: "Document status is now resubmitted.",
    });
  };

  const showSavePrivilege = async () => {
    return await showConfirmationDialog({
      title: "Are you sure you want to save changes?",
      text: "Privilege will be fetched once saved.",
      confirmButtonText: "Yes, Save!",
      successTitle: "Privileges successfully updated!",
      successText: "Your privilege is now saved.",
    });
  };

  const showAssignToAllCourses = async () => {
    return await showConfirmationDialog({
      title: "Are you sure you want to Assign?",
      text: "Assign to All Courses!",
      icon: "warning",
      confirmButtonText: "Yes, Assign All!",

      confirmButtonColor: '#007BFF', 
      cancelButtonColor: '#28A745', 

      successTitle: "Processing!",
      successText: "Please wait patiently."
      
    });
  };

  const showAssignToAllFaculty = async () => {
    return await showConfirmationDialog({
      title: "Are you sure you want to Assign?",
      text: "Assign to All Faculty!",
      icon: "warning",
      confirmButtonText: "Yes, Assign All!",

      confirmButtonColor: '#007BFF', 
      cancelButtonColor: '#28A745', 

      successTitle: "Processing!",
      successText: "Please wait patiently."

    });
  };

  const showDeleteUser = async () => {
    return await showConfirmationDialog({
      title: "Are you sure you want to delete?",
      text: "Once deleted, you cannot retrieve this user.",
      icon: "warning",
      confirmButtonText: "Yes, Delete!",

      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6', 

      successTitle: "Successfully Deleted!",
      successText: "User has been deleted.",
    });
  };

  const showDeleteCourse = async () => {
    return await showConfirmationDialog({
      title: "Are you sure you want to course?",
      text: "Once deleted, you cannot retrieve this course.",
      icon: "warning",
      confirmButtonText: "Yes, Delete!",

      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6', 

      successTitle: "Successfully Deleted!",
      successText: "Course has been deleted.",
    });
  };

  
  const showDeleteDocument = async () => {
    return await showConfirmationDialog({
      title: "Are you sure you want to document?",
      text: "Once deleted, you cannot retrieve this document.",
      icon: "warning",
      confirmButtonText: "Yes, Delete!",

      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6', 

      successTitle: "Successfully Deleted!",
      successText: "Document has been deleted.",
    });
  };


  const showSubmitDocument = async () => {
    return await showSubmittalsDialog({
      title: "Are you sure you want to submit?",
      text: "Your document will be visible to admin.",
      confirmButtonText: "Yes, Submit!",
    });
  };

  const showResubmitDocument = async () => {
    return await showSubmittalsDialog({
      title: "Are you sure you want to resubmit?",
      text: "Your document will be visible to admin.",
      confirmButtonText: "Yes, Resubmit!",
    });
  };

  const showPromptAcademicYear = async () =>{
    return await showSubmittalsDialog({
      title: "Are you sure you want to change?",
      text: "The academic year will be updated, and all data from the previous semester will be refreshed.",
      confirmButtonText: "Yes, Change!",

      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6', 

    })
  }

  return {
    showApproveConfirmation,
    showResubmitConfirmation,
    showSavePrivilege,
    showDeleteUser,
    showSubmitDocument,
    showResubmitDocument,
    showDeleteCourse,
    showDeleteDocument,

    showAssignToAllCourses,
    showAssignToAllFaculty,

    showPromptAcademicYear
  };
};
