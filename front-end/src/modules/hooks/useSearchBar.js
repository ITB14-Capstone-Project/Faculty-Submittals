import { useState } from "react";

export const useSearchBar = () => {
  const getFilteredData = (input, data) => {
    // Filter the data based on the input
    return data.filter((record) => {
      return Object.values(record).some((value) =>
        value.toString().toLowerCase().includes(input.toLowerCase())
      );
    });
  };

  return { getFilteredData };
};
