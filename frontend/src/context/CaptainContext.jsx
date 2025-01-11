import React, { createContext, useState } from "react";

export const CaptainDataContext = createContext();

const CaptainContext = ({ children }) => {
  const [captain, setCaptain] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateCaptain = (captainData) => {
    setCaptain(captainData);
  };

  return (
    <div>
      <CaptainDataContext.Provider
        value={{
          captain,
          setCaptain,
          isLoading,
          setIsLoading,
          error,
          setError,
          updateCaptain,
        }}
      >
        {children}
      </CaptainDataContext.Provider>
    </div>
  );
};

export default CaptainContext;
