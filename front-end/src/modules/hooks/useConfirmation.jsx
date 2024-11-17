import Swal from 'sweetalert2';

export const useConfirmation = () => {
  const showApproveConfirmation = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Approve the document.",
      icon: "information",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Approve!"
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Successfully Approved!",
        // text: "Your file has been deleted.",
        icon: "success"
      });
      
      return true; 
    }

    return false;
  };

  const showResubmitConfirmation = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Resubmit the document.",
      icon: "information",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Approve!"
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Document Resubmitted!",
        text: "Document status is now resubmitted.",
        icon: "success"
      });
      
      return true; 
    }

    return false;
  };


  const showSavePrivilege = async () => {
    const result = await Swal.fire({
      title: "Are you save changes?",
      // text: "Privilege will be fetch once saved.",
      icon: "information",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Save!"
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Privileges successfully updated!",
        text: "Your privilege is now saved.",
        icon: "success"
      });
      
      return true; 
    }

    return false;
  };

  const showDeleteUser = async () => {
    const result = await Swal.fire({
      title: "Are you sure you want to delete?",
      text: "Once deleted, you cannot retrieve user anymore.",
      icon: "danger",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Save!"
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Successfully Deleted!",
        // text: "User is Deleted.",
        icon: "success"
      });
      
      return true; 
    }

    return false;
  };

  const showSubmitDocument = async () => {
    const result = await Swal.fire({
      title: "Are you sure you want to submit?",
      text: "Your document will be visible to admin.",
      icon: "information",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Submit!"
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Successfully Submitted!",
        // text: "User is Deleted.",
        icon: "success"
      });
      
      return true; 
    }

    return false;
  };

  
  const showResubmitDocument = async () => {
    const result = await Swal.fire({
      title: "Are you sure you want to resubmit?",
      text: "Your document will be visible to admin.",
      icon: "information",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Resubmit!"
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Successfully Resubmitted!",
        // text: "User is Deleted.",
        icon: "success"
      });
      
      return true; 
    }

    return false;
  };



  return { showApproveConfirmation, showResubmitConfirmation, showSavePrivilege, showDeleteUser, showSubmitDocument, showResubmitDocument};
};

