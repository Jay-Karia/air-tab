export function createConnectDevice(): HTMLElement {
    const component = document.createElement("section");
    component.className = "connect-device";
    component.innerHTML = `
		<h3>Connect a device</h3>
	`;

    return component;
}
