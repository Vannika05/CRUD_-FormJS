
const Students = [
    {
        id : 1,
        name : "Sok Dara",
        dob : "25/07/2000",
        gender : "Male" 
    },

    {
        id : 2,
        name : "Heng Nita",
        dob  : "02/10/2001",
        gender : "Female"
    }
]


const StudentID = document.getElementById("student-id");
const StudentName = document.getElementById("student-name")
const StudentDob = document.getElementById("student-dob")
const StudentGender = document.getElementById("student-gender")
const AddBtn = document.getElementById("add-btn")
const StudentData = document.getElementById("student-data") 

let editingID = null;

function showStudent(){

    StudentData.innerHTML = "";
  
    Students.forEach(student =>{
        StudentData.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.dob}</td>
        <td>${student.gender}</td>
        <td>
          <i class="fa-regular fa-pen-to-square" onClick= "editStudent(${student.id})"></i>
          <i class="fa-solid fa-trash" onClick="deleteStudent(${student.id})"></i>
        </td>
        </tr>

        `
    })
}

function clearForm(){
    StudentID.value = "";
    StudentName.value = "";
    StudentDob.value = "";
    StudentGender.value = "";
    StudentID.disabled = false;
    AddBtn.textContent = "Add Student";
    editingID = null; 
}

AddBtn.addEventListener("click", e =>{

    e.preventDefault();

    const id = Number(StudentID.value);
    const name = StudentName.value;
    const dob = StudentDob.value;
    const gender = StudentGender.value;

    if(StudentID.value === "" || name === "" || dob === "" || gender === ""){
    alert("Please fill in all fields!");
    return;
    }

    if(editingID === null){
        const idExists = Students.some(s => s.id === id);

        if(idExists){
          alert("This Student ID Already Exist!");
          return;
        }

     Students.push({id : id, name : name, dob : dob, gender : gender})

    }else {
    const student = Students.find(s => s.id === editingID);
    student.name = name;
    student.dob = dob;
    student.gender = gender;
}

    
 showStudent();
 clearForm();

})

function editStudent(id){
    const student = Students.find(s => s.id === id);

    StudentID.value = student.id;
    StudentName.value = student.name;
    StudentDob.value = student.dob;
    StudentGender.value = student.gender;

    StudentID.disabled = true;
    AddBtn.textContent = "Update Student";
    editingID = id;
}

function deleteStudent(id){
    const index = Students.findIndex(s => s.id === id);
    Students.splice(index,1);

    showStudent();
    clearForm();

}

showStudent()
