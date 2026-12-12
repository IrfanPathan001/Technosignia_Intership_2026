
import Header from "./components/header";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import "./App.css";

function App() {
    return (
        <div className="app">

            <Header
                title="Irfan Pathan"
                subtitle="Java Full Stack Developer | React Learner"
            />

            <Home
                studentName="Irfan Pathan"
                course="Java Full Stack Development"
                qualification="B.Tech"
            />

            <Footer
                year={2026}
                message="Learning React.js with Vite"
            />

        </div>
    );
}

export default App;
