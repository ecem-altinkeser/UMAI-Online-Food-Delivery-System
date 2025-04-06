import LoginPage from "./pages/LoginPage";
import CreateProfilePage from "./pages/CreateProfilePage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import { Routes, Route } from "react-router-dom";

function App() {

    return (
        <Routes>
            <Route path="/" exact element={<LoginPage />}/>
            <Route path="/create-account" element={<CreateProfilePage />} />
            <Route path="/change-password" element={<ChangePasswordPage />} />
        </Routes>        
    );
}

export default App;