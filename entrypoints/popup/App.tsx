import "./App.css";
import blackAndWhiteLogo from "../../assets/logo-bnw.png";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator"

function App() {
    return (
        <div>
            <div className="header">
                <div className="logo-container">
                    <img src={blackAndWhiteLogo} alt="Logo" className="logo" />
                    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                        airtab
                    </h4>
                </div>
                <div className="version-container">
                    <span id="version-number" className="version">
                        v0.1.0
                    </span>
                </div>
            </div>
            {/* <hr className="divider" /> */}
            <Separator />
            <div id="container"></div>
        </div>
    );
}

export default App;
