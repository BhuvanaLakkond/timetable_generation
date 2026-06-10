import { useState } from "react";
import "./App.css";

export default function App() {

  // ---------------- EMPTY SUBJECT STATE (ADMIN BUILDS IT) ----------------
  const [subjects, setSubjects] = useState([]);

  // ---------------- EMPTY TIMETABLE (OPTIONAL STRUCTURE) ----------------
  const [timetable, setTimetable] = useState({
    Monday: Array(6).fill(""),
    Tuesday: Array(6).fill(""),
    Wednesday: Array(6).fill(""),
    Thursday: Array(6).fill(""),
    Friday: Array(6).fill(""),
    Saturday: Array(6).fill("")
  });

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const timeSlots = ["9-10", "10-11", "11-12", "12-1", "2-3", "3-4"];

  // ---------------- ADD SUBJECT ----------------
  const addSubject = () => {
    const subject = document.getElementById("subject").value;
    const code = document.getElementById("code").value;
    const lecturer = document.getElementById("lecturer").value;
    const coordinator = document.getElementById("coordinator").value;

    if (!subject || !code) return;

    setSubjects([
      ...subjects,
      { subject, code, lecturer, coordinator }
    ]);

    document.getElementById("subject").value = "";
    document.getElementById("code").value = "";
    document.getElementById("lecturer").value = "";
    document.getElementById("coordinator").value = "";
  };

  // ---------------- DELETE SUBJECT ----------------
  const deleteSubject = (code) => {
    setSubjects(subjects.filter((s) => s.code !== code));
  };

  // ---------------- UPDATE SUBJECT ----------------
  const updateSubject = (code, field, value) => {
    const updated = subjects.map((s) =>
      s.code === code ? { ...s, [field]: value } : s
    );
    setSubjects(updated);
  };

  // ---------------- UPDATE TIMETABLE ----------------
  const updateTimetable = (day, index, value) => {
    const updated = { ...timetable };
    updated[day][index] = value;
    setTimetable(updated);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Admin Timetable System</h1>

      {/* ---------------- ADMIN PANEL ---------------- */}
      <h2>Admin Panel (Add Subjects Only)</h2>

      <input id="subject" placeholder="Subject Name" />
      <input id="code" placeholder="Subject Code" />
      <input id="lecturer" placeholder="Lecturer" />
      <input id="coordinator" placeholder="Coordinator" />

      <button onClick={addSubject}>Add Subject</button>

      {/* ---------------- TIMETABLE ---------------- */}
      <h2 style={{ marginTop: "30px" }}>Weekly Timetable (Admin Controlled)</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Day</th>
            {timeSlots.map((t, i) => (
              <th key={i}>{t}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <td><b>{day}</b></td>

              {timetable[day].map((sub, index) => (
                <td key={index}>
                  <select
                    value={sub}
                    onChange={(e) => updateTimetable(day, index, e.target.value)}
                  >
                    <option value="">-- Select Subject --</option>

                    {subjects.map((s) => (
                      <option key={s.code} value={s.subject}>
                        {s.subject}
                      </option>
                    ))}
                  </select>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---------------- COURSE DETAILS ---------------- */}
      <h2 style={{ marginTop: "30px" }}>Course Details (Dynamic)</h2>

      {subjects.length === 0 ? (
        <p>No subjects added yet. Admin must add subjects first.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Code</th>
              <th>Subject</th>
              <th>Lecturer</th>
              <th>Coordinator</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((s) => (
              <tr key={s.code}>
                <td>{s.code}</td>

                <td>
                  <input
                    value={s.subject}
                    onChange={(e) =>
                      updateSubject(s.code, "subject", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    value={s.lecturer}
                    onChange={(e) =>
                      updateSubject(s.code, "lecturer", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    value={s.coordinator}
                    onChange={(e) =>
                      updateSubject(s.code, "coordinator", e.target.value)
                    }
                  />
                </td>

                <td>
                  <button onClick={() => deleteSubject(s.code)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}