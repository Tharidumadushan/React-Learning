import { Component } from "react";
import SearchBar from "./SearchBar";
import StudentCard from "./StudentCard";

class ClassComponentActivityIndex extends Component{
  constructor(props){
    super(props);
    this.state = {text:"amal",name:"Tharindu"}
  }
  
  handleChange = (event) => {
    console.log(event.target.value);
    this.setState({text:event.target.value});
  };

  render(){
     const Students = [
    { name: "Amal", age: "20", hometown: "Kegalla" },
    { name: "Salinda", age: "25", hometown: "Rajangane" },
    { name: "Manjulaa", age: "30", hometown: "Ganethenna" },
  ];

    const SearchStudents = Students.filter((student) => student.name.toLowerCase().includes(this.state.text.toLowerCase()));

    return (
    <div>
      <h1>Class Component Activity</h1>
      <SearchBar onSearch={this.handleChange} searchText = {this.state.text} />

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
      <p id="sample-text">{this.state.name}</p>
    </div>
  );
  }
}

export default ClassComponentActivityIndex;