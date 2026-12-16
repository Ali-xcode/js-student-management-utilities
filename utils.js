const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];

const calculateGrade = (score) => {
  if (score >= 90) {
    return "A";
  }
nodennnnnnnn
  if (score >= 80) {
    return "B";
  }

  if (score >= 70) {
    return "C";
  }

  return "F";
};

const filterStudents = (students, minScore) => {
  return students.filter((student) => student.score >= minScore);
};

const averageScore = (students) => {
  if (students.length === 0) {
    return 0;
  }

  const total = students.reduce((sum, student) => sum + student.score, 0);
  return Math.round((total / students.length) * 100) / 100;
};

const searchByName = (students, query) => {
  const searchText = query.toLowerCase();
  return students.filter((student) =>
    student.name.toLowerCase().includes(searchText)
  );
};

const getSummary = (students) => {
  if (students.length === 0) {
    return {
      total: 0,
      average: 0,
      highest: 0,
      lowest: 0,
      passRate: 0
    };
  }

  const scores = students.map((student) => student.score);
  const passingStudents = students.filter((student) => student.score >= 70);
  const passRate = (passingStudents.length / students.length) * 100;

  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
    passRate: passRate
  };
};

if (require.main === module) {
  console.log("calculateGrade(85):", calculateGrade(85));
  console.log(
    "filterStudents(students, 80):",
    filterStudents(students, 80)
  );
  console.log("averageScore(students):", averageScore(students));
  console.log("searchByName(students, \"sam\"):", searchByName(students, "sam"));
  console.log("getSummary(students):", getSummary(students));

  console.log("Empty array average:", averageScore([]));
  console.log("Empty array filter:", filterStudents([], 80));
  console.log("Empty array search:", searchByName([], "sam"));
  console.log("Empty array summary:", getSummary([]));

  console.log("Uppercase search:", searchByName(students, "SAM"));
  console.log("Lowercase search:", searchByName(students, "sam"));
  console.log("No matching search:", searchByName(students, "Alex"));

  console.log("Grade 90:", calculateGrade(90));
  console.log("Grade 89:", calculateGrade(89));
  console.log("Grade 80:", calculateGrade(80));
  console.log("Grade 79:", calculateGrade(79));
  console.log("Grade 70:", calculateGrade(70));
  console.log("Grade 69:", calculateGrade(69));
}

module.exports = {
  students,
  calculateGrade,
  filterStudents,
  averageScore,
  searchByName,
  getSummary
};
