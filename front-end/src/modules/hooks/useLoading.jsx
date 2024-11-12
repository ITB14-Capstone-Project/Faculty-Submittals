import React from 'react' //!! DO NOT REMOVE !!
import { Oval } from "react-loader-spinner";

const useLoading = ({height=30, width=30, marginTop=50}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: `${marginTop}px`,
      }}
    >
      <Oval
        height={height}
        width={width}
        color="rgb(230, 121, 50)"
        visible={true}
        ariaLabel="oval-loading"
        secondaryColor="rgb(230, 121, 50)"
        strokeWidth={2}
        strokeWidthSecondary={2}
      />
    </div>
  );
};

export default useLoading;
