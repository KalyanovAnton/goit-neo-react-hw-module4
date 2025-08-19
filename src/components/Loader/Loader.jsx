import { HashLoader } from "react-spinners";
import { useState } from "react";

export default function Loader() {
  const overrideStyles = {
    display: "block",
    margin: "0 auto",
    borderColor: "blue",
  };

  const [loading] = useState(true);

  return (
    <div className="sweet-loading">
      <HashLoader
        color="blue"
        loading={loading}
        cssOverride={overrideStyles}
        size={35}
      />
    </div>
  );
}
