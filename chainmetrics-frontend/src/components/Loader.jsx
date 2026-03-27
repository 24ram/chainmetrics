import { useEffect } from "react";

function Loader({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="loader-container">
      <div className="globe"></div>
      <h1 className="logo">ChainMetrics</h1>
    </div>
  );
}

export default Loader;