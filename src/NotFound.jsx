import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 7000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div>
      <h1>Page not found 404</h1>
      <p>Redirecting to Home in 7 seconds...</p>
    </div>
  );
}

export default NotFound;