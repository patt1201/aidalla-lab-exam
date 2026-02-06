function StudentComponent({ name, course, year }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">
            <strong>Course:</strong> {course}
          </p>
          <p className="card-text">
            <strong>Year:</strong> {year}
          </p>
        </div>
      </div>
    </div>
  );
}

export default StudentComponent;
