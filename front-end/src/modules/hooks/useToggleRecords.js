import React, { useState } from "react";

const useToggleRecords = () => {
  const [visibleRecords, setVisibleRecords] = useState(10);
  const [showAllRecords, setShowAllRecords] = useState(false);

  const handleToggleRecords = (recordsLength) => {
    if (showAllRecords) {
      setVisibleRecords(10); // Show only 10 rows
    } else {
      setVisibleRecords(recordsLength); // Show all rows
    }
    setShowAllRecords(!showAllRecords); // Toggle the state
  };
  return { visibleRecords, handleToggleRecords, showAllRecords };
};

export default useToggleRecords;
