function Header({StudentName, course}){
    return(
        <header className="header">
            <h1>Welcome to My React Applications</h1>
            <h3>Student: {StudentName}</h3>
            <p>Course: {course}</p>

        </header>
    );

}

export default Header;