import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Magic from "./pages/Magic"

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/magic" element={<Magic />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
