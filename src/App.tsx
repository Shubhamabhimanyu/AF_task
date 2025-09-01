import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import InputBox from "./Components/InputBox/InputBox";
import SignIn from "./Components/SignIn/SignIn";
import Navbar from "./Components/Navbar/Navbar";
import SignUp from "./Components/SignUp/SignUp";
import { UserProvider } from "./Components/UserContext/UserContext";
function App() {
  return (
  <>
  <UserProvider>
    <Router>
     <Navbar/>

      <Routes>
        <Route path="/" element={<InputBox/>} />
        <Route path="/signin" element={<SignIn/>} />
        <Route path="/signup" element={<SignUp/>} />
      </Routes>
    </Router>
  </UserProvider>
  </>
  );
}

export default App;
