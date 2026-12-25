<div align="center">

<img src="./assets/logo.png" width="80" alt="AirTab Logo" />

# AirTab


Send tabs **to any** browser on **any** device. <br>

<img src="./gallery/popup_connected.png" width="380" alt="Popup View" />

</div>

## Features
- Send tabs to any browser on any device
- Secure and private, no tracking or analytics
- Open source and free to use
- Cross browser support (Chrome, Firefox, Edge, Safari)

## Installation

<i>⚠️ Currently the extension is only published to Firefox. You can install it manually by following the instructions below.</i>

- **Firefox**: https://addons.mozilla.org/en-US/firefox/addon/airtab/

### From unpacked extension
<i>ℹ️ You do not need any other setup, just download and load the unpacked extension </i>

Download the latest release from the [Releases](https://github.com/Jay-Karia/air-tab/releases) page and load the unpacked extension in your browser.

### From source

1. Clone the repository:
   ```bash
   git clone https://github.com/Jay-Karia/air-tab.git
   ```

2. Navigate to the project directory:
   ```bash
   cd air-tab
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Add env variables:
    - Create a `.env` file in the **root/**, **server/**, and **server/** directories and follow the `.env.example` file to add the required environment variables.

5. Build the extension:
   <br><i>To build the extension for different browsers [read WXT docs](https://wxt.dev/guide/essentials/target-different-browsers.html)</i>
   ```bash
   npm run build // For Chrome
   npm run build:firefox // For Firefox
   ```

6. Start the web app:
   ```bash
   cd web
   npm run dev
   ```

7. Start the server:
   ```bash
   cd server
    npm run dev
   ```

8. Load the extension in your browser:
   - For Chrome: Go to `chrome://extensions/`, enable "Developer mode", click "Load unpacked", and select the `dist/chrome` folder.
   - For Firefox: Go to `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on", and select the `dist/firefox/manifest.json` file.

**VITE_APP_BASE_URL**: https://air-tab.vercel.app/
<br />
**VITE_SERVER_BASE_URL**: https://air-tab.onrender.com/

## Limitation

Cannot send notifications to iOS devices
