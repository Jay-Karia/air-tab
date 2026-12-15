import { useSearchParams } from "react-router-dom";
import logo from "../logo.png";
import { useState } from "react";
import { Skeleton } from "../components/ui/skeleton.tsx";
import { Card, CardContent, CardHeader } from "../../../components/ui/card.tsx";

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

            {loading && (
                <div className="flex flex-col items-center mt-10 w-full">
                    <Card className="w-full max-w-xs">
                        <CardHeader>
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-4 w-1/2" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="aspect-video w-full" />
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}

export default Magic;
