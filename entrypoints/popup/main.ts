import "./style.css";
import { createConnectDevice } from "../../components/connectDevice";
import type { State } from "@/types/state";
// import {fetchVersion} from "@/lib/fetchVersion";

const container = document.getElementById("container") as HTMLDivElement;
const currentState: State = "disconnected";

const versionElement = document.getElementById("version-number") as HTMLDivElement;
const appVersion = "0.1.0"
versionElement.textContent = `v${appVersion}`;

const connectDeviceComponent = createConnectDevice();
if (currentState === "disconnected") {
    container.appendChild(connectDeviceComponent);
}
