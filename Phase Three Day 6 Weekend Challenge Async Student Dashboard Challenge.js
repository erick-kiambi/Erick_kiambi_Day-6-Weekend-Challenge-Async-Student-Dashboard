challenge.js
function fetchStudents() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 1, name: "Amina Osei", score: 87, phase: 3 },
                { id: 2, name: "Brian Mwangi", score: 45, phase: 2 },
                { id: 3, name: "Cate Wanjiru", score: 92, phase: 3 },
                { id: 4, name: "David Otieno", score: 68, phase: 1 },
                { id: 5, name: "Eva Kamau", score: 55, phase: 2 },
                { id: 6, name: "Frank Mutua", score: 88, phase: 3 }
            ]);
        }, 1500);
    });
}

async function runReport() {
    try {
        // Fetch students
        const students = await fetchStudents();

        // Task 1: Add grade using map() and spread
        const gradedStudents = students.map(student => ({
            ...student,
            grade:
                student.score >= 80
                    ? "Distinction"
                    : student.score >= 60
                    ? "Pass"
                    : "Fail"
        }));

        // Task 2: Filter passing students
        const passingStudents = gradedStudents.filter(
            student => student.score >= 60
        );

        // Task 3: Calculate average score using reduce()
        const totalScore = students.reduce(
            (total, student) => total + student.score,
            0
        );

        const averageScore = totalScore / students.length;

        // Task 4: Print each student
        gradedStudents.forEach(student => {
            console.log(
                `${student.name} | Phase ${student.phase} | ${student.score}% | ${student.grade}`
            );
        });

        // Task 5: Print summary
        console.log("");
        console.log(`Total Students : ${students.length}`);
        console.log(`Passing        : ${passingStudents.length}`);
        console.log(`Average Score  : ${averageScore.toFixed(2)}%`);

    } catch (error) {
        console.error("Error generating student report:", error);
    }
}

runReport();