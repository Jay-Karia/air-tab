import { useSearchParams } from "react-router-dom";
import logo from "../../public/logo.png";

function Magic() {
    const [searchParams] = useSearchParams();
    const instanceId = searchParams.get("instanceId");
    const key = searchParams.get("key");

    return (
        <div className="flex flex-col items-center min-h-screen">
            <img
                src={logo}
                alt="AirTab Logo"
                className="w-14 h-14 mx-auto mt-10"
            />
            <h1 className="text-2xl font-bold text-center mt-4 text-gray-200">
              AirTab
            </h1>
        </div>
    );
}

export default Magic;
