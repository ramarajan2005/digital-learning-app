export const students = Array.from({ length: 500 }, (_, i) => {
    const id = i + 1;
    const firstNames = ["Aarav", "Aditi", "Arjun", "Ananya", "Ravi", "Priya", "Vikram", "Neha", "Rahul", "Kavya", "Karan", "Sneha", "Rohit", "Pooja", "Ajay", "Meera", "Sanjay", "Riya", "Vivek", "Roshni", "Amit", "Ishita", "Sumit", "Simran", "Deepak", "Shruti"];
    const lastNames = ["Sharma", "Singh", "Patel", "Gupta", "Kumar", "Rao", "Reddy", "Iyer", "Nair", "Das", "Joshi", "Bhat", "Mishra", "Chauhan", "Verma", "Yadav", "Tiwari", "Deshmukh", "Choudhury", "Menon", "Krishnan", "Ahuja", "Bose", "Pillai", "Seth", "Sen"];

    const firstName = firstNames[id % firstNames.length];
    const lastName = lastNames[(id * 7) % lastNames.length];

    const name = `${firstName} ${lastName}`;
    const courseOptions = [
        "Machine Learning", "Data Structures", "Business Analytics", "Cloud Computing", "Software Engineering", "Cybersecurity", "Artificial Intelligence", "Information Systems",
        "Thermodynamics", "Fluid Mechanics", // Mech
        "Circuit Theory", "Power Systems", // EEE
        "Digital Electronics", "Signals and Systems", // ECE
        "Aerodynamics", "Flight Dynamics" // Aero
    ];
    const course = courseOptions[id % courseOptions.length];

    let department = "CS";
    if (course === "Business Analytics" || course === "Information Systems") department = "Business";
    else if (course === "Cloud Computing" || course === "Software Engineering") department = "IT";
    else if (course === "Machine Learning" || course === "Artificial Intelligence") department = "Data Science";
    else if (course === "Thermodynamics" || course === "Fluid Mechanics") department = "Mech";
    else if (course === "Circuit Theory" || course === "Power Systems") department = "EEE";
    else if (course === "Digital Electronics" || course === "Signals and Systems") department = "ECE";
    else if (course === "Aerodynamics" || course === "Flight Dynamics") department = "Aero";


    const yearOptions = ["2nd", "3rd", "4th"];
    const year = yearOptions[id % yearOptions.length];

    const scoreBase = 45 + (id * 13) % 55;
    const score = scoreBase > 100 ? 100 : scoreBase;

    const attendanceBase = 60 + (id * 17) % 40;
    const attendance = attendanceBase > 100 ? 100 : attendanceBase;

    let status = "Average";
    let statusReason = "";

    if (score >= 85) {
        status = "Excellent";
        if (attendance >= 90) statusReason = "Student is exceptional in both academic studies and attendance.";
        else if (attendance >= 75) statusReason = "Student has excellent academic scores despite average attendance.";
        else statusReason = "Student excels academically but has poor attendance.";
    }
    else if (score >= 70) {
        status = "Good";
        if (attendance >= 90) statusReason = "Student has good academic scores and maintains excellent attendance.";
        else if (attendance >= 75) statusReason = "Student maintains a solid balance of good scores and adequate attendance.";
        else statusReason = "Student's scores are good, but they need to improve their attendance.";
    }
    else if (score < 60 || attendance < 75) {
        status = "At Risk";
        if (score < 60 && attendance < 75) statusReason = "Student is struggling significantly in both academics and attendance.";
        else if (score < 60) statusReason = "Student has good attendance but is struggling heavily with academic studies.";
        else statusReason = "Student has adequate scores but is at risk due to very poor attendance.";
    }
    else {
        // Average
        if (attendance >= 90) statusReason = "Student has average academic performance despite excellent attendance.";
        else if (attendance >= 75) statusReason = "Student performs averagely across both academics and attendance.";
        else statusReason = "Student has average scores but their attendance is starting to slip.";
    }

    return {
        id,
        name,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@uni.edu`,
        course,
        department,
        year,
        score,
        status,
        attendance,
        statusReason
    };
});
