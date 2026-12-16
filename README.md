# Student Utility Script

A simple JavaScript homework project for working with student data.

## Features

- Calculate grades from scores
- Filter students by minimum score
- Calculate the average score
- Search students by name
- Create a summary with total, average, highest, and lowest scores
- Calculate pass rate

## Run

Make sure Node.js is installed, then run:

```bash
node utils.js
```

The script prints example results and checks empty arrays, search matching, and grade boundaries.

## Example Functions

```javascript
calculateGrade(85);
filterStudents(students, 80);
averageScore(students);
searchByName(students, "sam");
getSummary(students);
```

You can also import the functions into another Node.js file:

```javascript
const { calculateGrade, averageScore } = require("./utils");
```
