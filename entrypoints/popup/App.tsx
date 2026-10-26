import "./App.css";
import blackAndWhiteLogo from "../../assets/logo-bnw.png";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

function App() {
    return (
        <Card className="w-full max-w-sm h-full">
            <CardContent>
                <div>
                    <div className="header">
                        <div className="logo-container">
                            <img
                                src={blackAndWhiteLogo}
                                alt="Logo"
                                className="logo"
                            />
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
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
                <div id="container"></div>
            </CardFooter>
        </Card>
    );
}

export default App;
