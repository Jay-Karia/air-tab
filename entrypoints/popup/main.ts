import "./style.css";
import { createConnectDevice } from "../../components/connectDevice";
import type { State } from "@/types/state";

const container = document.getElementById("container") as HTMLDivElement;
const currentState: State = "disconnected";

const connectDeviceComponent = createConnectDevice();
if (currentState === "disconnected") {
    container.appendChild(connectDeviceComponent);
}
