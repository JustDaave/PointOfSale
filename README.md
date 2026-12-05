# Point of Sale

DESIGNED FOR TABLET AND MOBILE

A responsive React Native point-of-sale app built with Expo SDK 58 and Expo Router, styled with Material Design 3. Staff sign in with a PIN, build orders from the menu, and print a receipt at checkout (or skip it when no printer is available). The Orders screen has a Today tab that summarizes the shift with total sales, order count, average order value, the top three sellers, and the five most recent sales, plus a History tab with every saved order. Any receipt can be viewed or reprinted from either tab. Customers can be added by scanning the barcode on their driver's license, which shows their age, ID validity, visits, and favorite products. Orders and customers are saved on the device, and the app has a light and dark theme.

## How this app uses Material Design

Throughout this app I implimented Googles material design system to make the point of sale visually appealing and usable. To start off I generated a full light and dark color scheme with googles material color tool. This allows dark mode to work through all my screens. The text sizes also follow the material type scale, such as the headline styles and label styles for buttons. The corner sizes in elements like the text fields and dialogs follow the Material corner radius scale. Icons on my app come from Material Symbols on Android and web.

For the Layout of my app it switches between the phone and tablet layout at the Material breakpoints of 600 and 840 pixels. Also for components in my app I build a set of reusable Material components and used them throughout. This includes Buttons, segmented-buttons, chips, cards, text-fields, top-app-bar, snackbar, and more which Material Design provides the design system for. The most used component of those was Button which supports four Material design button styles, and filled buttons are for the main action on a screen.

## Extra Expo packages

- [`expo-symbols`](https://docs.expo.dev/versions/v58.0.0/sdk/symbols/) — cross-platform SF Symbols and Material Symbols.
- [`expo-status-bar`](https://docs.expo.dev/versions/v58.0.0/sdk/status-bar/) — native status bar styling.
- [`expo-print`](https://docs.expo.dev/versions/v58.0.0/sdk/print/) — generates an itemized receipt and opens the native Android or iOS print dialog during checkout.
- [`expo-camera`](https://docs.expo.dev/versions/v58.0.0/sdk/camera/) — scans the PDF417 barcode on the back of a driver's license and takes a photo of the ID.
- [`@react-native-async-storage/async-storage`](https://docs.expo.dev/versions/v58.0.0/sdk/async-storage/) — saves orders, customers, and the theme setting on the device.
- [`expo-file-system`](https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/) — copies ID photos into the app's document folder so they are kept after a restart.
- [`expo-image-picker`](https://docs.expo.dev/versions/v58.0.0/sdk/imagepicker/) — on web, lets staff upload a photo of an ID barcode when the laptop camera can't read it.
- [`barcode-detector`](https://github.com/Sec-ant/barcode-detector) — ZXing barcode reader used on web, because Chrome's built-in reader can find an ID barcode but return empty text.
- [`expo-haptics`](https://docs.expo.dev/versions/v58.0.0/sdk/haptics/) — vibration feedback when scanning an ID, adding items, and entering a wrong PIN.

Expo Router is also provided by `expo-router` for file-based navigation, route parameters, and protected routes.

## Screenshots

### Register and order

![Frame 1](./Frame1.png)

### Staff sign-in

![Frame 2](./Frame2.png)

### Identification results

![Frame 3](./Frame3.png)

### Mobile register

![Mobile](./Mobile.png)

## Run locally

Use Node.js 24 LTS (`nvm use` reads the included `.nvmrc`). SDK 58 supports Node.js 22.13+, 24.3+, or 26+; Node.js 25 is not supported.

```bash
npm install
npm start
```

This starts the Expo development server in localhost mode for an emulator, simulator, or web browser running on the same computer.

### Physical device

To run the app in Expo Go on a separate phone or tablet, use tunnel mode:

```bash
npm install
npm run start:tunnel
```

Use the SDK 58 version of Expo Go on your phone or tablet. Keep the terminal running and scan the displayed QR code using Expo Go. Tunnel mode is recommended because school, public, or guest Wi-Fi may prevent devices from communicating directly. On a physical iPhone, sign in to the same Expo account in Expo Go and Expo CLI if prompted.

After upgrading from SDK 57, clear the old Metro cache once:

```bash
npm start -- --clear
# For a separate phone or tablet:
npm run start:tunnel -- --clear
```
