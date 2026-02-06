import { useState } from "react";

function Home() {
  const [message, setMessage] = useState("Welcome!");
  const [info, setInfo] = useState("This is the home page of the Student Info App.");

  return (
    <div className="text-center mt-5">
      <h2 className="mb-4">{message}</h2>
      <p className="lead">{info}</p>
    </div>
  );
}

export default Home;
