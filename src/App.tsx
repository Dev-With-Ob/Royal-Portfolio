import Petals from "./components/Animations/Petals";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Skill from "./components/Skills/Skill";
import Connect from "./components/Connect/Connect";
import Projects from "./components/projects/Projects";
import ChatBot from "./components/chats/ChatBot";
function App() {
  return (
    <>
      <Petals />
      <ChatBot/>
      <Home  />
      <About />
      <Projects/>
      <Skill/>
      <Connect/>
    </>
  )
}

export default App;
