import Header from "./components/Header"
import Home from "./components/Home"
import Footer from "./components/Footer"
import "./App.css";

function App() {

  return (
    <div className = "app">
      <Header StudentName="Irfan Pathan"
        course="Full Stack Devlopment">
          
      </Header>

      <Home 
      title="Welcome to React.js"
      description="React is a JavaScript library used to build user interfaces.">
      </Home>

      <Footer 
      company="Technosignia Internship" > 
        </Footer>

    </div>
   
  )
}

export default App
