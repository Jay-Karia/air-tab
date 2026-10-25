# AirTab - Planning Document

The planning for the project.

## Summary

This project will help to send browser tabs from computer to mobile and vice versa irrespective of the browser.

An initial setup will be required to connect the devices. After that the user can send tabs with just one click, and a notification will be sent to their device of the tab.

Transfers available:

- PC to Mobile
- PC to PC
- Mobile to PC

## User Flow

- User will download the extension on their desktop browser.
- A **magic link** will be generated.

**PC to Mobile**
- The user will open the link on mobile or scan the QR code, which will connect the devices.

**PC to PC**

- User will download the extension on their desktop browser from which they want to receive.
- Paste the **magic link** to connect two PCs.

**Mobile to PC**

- Connect the devices using the **magic link** or QR code.
- Add the app to `home screen` for easy access.
- When the link is opened, click on `Share` button and select the AirTab app to send the tab to the connected PC.

## MVP Features

- **Pairing**: PC extension generates a **magic link** or QR code to connect devices. Which will be then opened on the mobile device to connect.
- **Send Tab**: User can send the tab from PC to mobile.
- **Receive Tab**: User can receive the notification when the tab was shared from PC.
- **Mobile to PC**: User can send the tab from mobile to PC.

Only 1-1 pairing is supported in the MVP.
