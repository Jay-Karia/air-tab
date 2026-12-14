import { useSearchParams } from "react-router-dom";
import logo from "../../public/logo.png";
import { useState } from "react";

function Magic() {
    const [searchParams] = useSearchParams();
    const instanceId = searchParams.get("instanceId");
    const key = searchParams.get("key");

    const [loading, setLoading] = useState(true);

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

            <div className="flex flex-col items-center justify-center mt-10 gap-4">
                <>

                </>
            </div>
        </div>
    );
}

export default Magic;
