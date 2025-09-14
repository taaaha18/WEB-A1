const students = [
  { name: "Ali", age: 22, marks: 85 },
  { name: "Ayesha", age: 20, marks: 92 },
  { name: "Bilal", age: 23, marks: 78 },
  { name: "Ibrahim", age: 22, marks: 76 },
  { name: "Usama", age: 21, marks: 80 }
];


function sortByMarksDescending(arr) {
  return [...arr].sort((a, b) => b.marks - a.marks);
}


function getNamesWithMarksAbove80(arr) {
  return arr
    .filter(student => student.marks > 80)
    .map(student => student.name);
}


function getStudentsOlderThan21(arr) {
  return arr.filter(student => student.age > 21);
}


console.log("Sorted by marks (desc):", sortByMarksDescending(students));
console.log("Names with marks > 80:", getNamesWithMarksAbove80(students));
console.log("Students older than 21:", getStudentsOlderThan21(students));
