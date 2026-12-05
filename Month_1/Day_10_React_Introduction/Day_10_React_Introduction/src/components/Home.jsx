function Home({title, description}){
    return(
        <main className="home">
            <h2>{title}</h2>
            <p>{description}</p>

                <h3>React Introductions</h3>

            <ul>
                <li>What is React.js?</li>
                <li>Advantages of React</li>
                <li>Components</li>
                <li>JSX</li>
                <li>Functional Components</li>
                <li>Props</li>
                <li>Introduction to Vite</li>
            </ul>


        </main>
    );
}

export default Home;