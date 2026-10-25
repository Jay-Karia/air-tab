import "./App.css";
import blackAndWhiteLogo from "../../assets/logo-bnw.png";
import { Button } from "@/components/ui/button";

function App() {
    return (
        <div>
            <div className="header">
                <div className="logo-container">
                    <img src={blackAndWhiteLogo} alt="Logo" className="logo" />
                    <h2>airtab</h2>
                </div>
                <div className="version-container">
                    <span id="version-number" className="version">
                        v0.1.0
                    </span>
                </div>
            </div>
            <hr className="divider" />
            <Button>Button</Button>
            <div id="container"></div>
        </div>
    );
}

export default App;
