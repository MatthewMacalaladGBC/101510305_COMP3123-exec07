export default function Info({info}) {
    const {course, student_num, name, school, city} = info

    return (
        <div>
            <h1>Welcome to {course}</h1>
            <h2>React JS Programming Week09 Lab Exercise</h2>
            <h3>Student Number: {student_num}</h3>
            <h3>Name: {name}</h3>
            <strong>{school}, {city}</strong>
        </div>
    )
};