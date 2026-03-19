import "./App.css";
import { BrowserRouter, Routes, Route }
    from "react-router-dom";
import SignIn from "./screens/signin";
import SignUp from "./Screens/Signup";
import ChatHome from "./screens/chatHome";

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route exact path="/"
                        element={<SignIn />} />
                    <Route path="/Signup"
                        element={<SignUp />} />
                    <Route path="/chat-home/:receiverId"
                        element={<ChatHome />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
