import { useEffect } from "react";

function Alert({ message, type, clear }) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      clear();
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, clear]);

  if (!message) return null;

  return (
    <div className={`alert alert-${type} text-center`}
    style={{
      position:"fixed",
      top: "8rem",
      left:"50%",
      transform:"translateX(-50%)",
      zIndex: 9999,
      minWidth: "300px"
    }}
    >
      {message}
    </div>
  );
}

export default Alert;
