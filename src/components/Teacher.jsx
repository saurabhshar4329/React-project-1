export default function Teacher() {
  const teacher = {
    name: "Supriya mam",
    subject: "Frontend Development",
    qualification: "M.Sc, B.Ed"
  };

  return (
    <div className="teacher">
      <h2>Teacher Details</h2>
      <p><strong>Name:</strong> {teacher.name}</p>
      <p><strong>Subject:</strong> {teacher.subject}</p>
      <p><strong>Qualification:</strong> {teacher.qualification}</p>
    </div>
  );
}
