import { useEffect, useState } from "react";
import { debounce } from "lodash";

const useScreenSize = () => {
  const [screenSize, setScreenSize] = useState<number>(0);

  useEffect(() => {
    // Debounced resize handler (200ms delay)
    const handleResize = debounce(() => {
      setScreenSize(window.innerWidth);
    }, 200);

    // Set initial size
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => {
      handleResize.cancel(); // cancel pending debounced calls
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobileView = screenSize <= 640;
  const isTabletView =  screenSize <= 768;

  return { isMobileView, isTabletView };
};

export default useScreenSize;
