import { useState } from "react";
import SearchBar from "./SearchBar";
import StudentCard from "./StudentCard";

function CCIndex() {
    // Use state to change and update values
  const [text, settext] = useState("Ama");

  const Students = [
    { name: "Amal", age: "20", hometown: "Kegalla" },
    { name: "Salinda", age: "25", hometown: "Rajangane" },
    { name: "Manjulaa", age: "30", hometown: "Ganethenna" },
  ];

  const SearchStudents = Students.filter((student) => student.name.toLowerCase().includes(text.toLowerCase()));

  // Handler function for the event
  const handleChange = (event) => {
    console.log(event.target.value);
    settext(event.target.value);
  };

  return (
    <div>
      <h1>My React CCIndex</h1>
      <SearchBar onSearch={handleChange} searchText = {text} />

      {SearchStudents.map((student, index) => {
        return (
          <StudentCard
            key={index}
            name={student.name}
            age={student.age}
            hometown={student.hometown}
          />
        );
      })}

      <hr />
      <p id="sample-text">{text}</p>
    </div>
  );
}

export default CCIndex;