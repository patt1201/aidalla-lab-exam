import { useEffect, useState } from "react";
import StudentComponent from "../components/StudentComponent";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchStudents = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal }
        );

        if (!response.ok) {
          throw new Error("Server responded with an error");
        }

        const data = await response.json();
        setStudents(data);
      } catch (err) {
        // 🔑 Handle terminated / aborted connection
        if (err.name === "AbortError") {
          console.log("Fetch aborted: component unmounted or request cancelled");
          return;
        }

        setError("Connection lost. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();

    // 🧹 Cleanup runs when component unmounts
    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger mt-4 text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Students List</h2>

      <div className="row">
        {students.map((student) => (
          <StudentComponent
            key={student.id}
            name={student.name}
            course="Computer Science"
            year="3rd Year"
          />
        ))}
      </div>
    </div>
  );
}

export default Students;
