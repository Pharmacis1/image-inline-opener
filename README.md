# Image Inline Opener (Chrome Extension)

A Google Chrome extension designed to seamlessly intercept image downloads (`.jpg`, `.jpeg`, `.png`, etc.) from enterprise systems like Service Desk (Ivanti HEAT) and force them to open in a beautiful, dark-themed new tab instead of cluttering your local `Downloads` folder.

## Features
- **Smart Interception:** Catches image downloads before they touch the hard drive using Chrome's Downloads API.
- **Domain Focused:** Intelligently only activates when the user has the target Service Desk tab open, ensuring your personal web browsing (like downloading memes from VK) is unaffected.
- **CORS Bypass:** Uses Chrome's `host_permissions` to securely fetch images from external cloud storages (like VK Cloud or Amazon S3) without Cross-Origin Resource Sharing (CORS) errors.
- **Manifest V3:** Built using the latest, most secure, and performant Chrome Extension architecture.

## Installation (Developer Mode)
1. Download or clone this repository to your computer.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** (Загрузить распакованное расширение) and select the folder containing this extension.
5. You're good to go!

## Under the Hood
The extension works by bypassing the application's hidden download iframes. Instead of relying on `Content-Disposition` headers (which are often overridden by Cloud Providers), the extension's `background.js` (Service Worker) listens to the `chrome.downloads.onCreated` event. Once an image download is caught, it cancels the native download and opens a custom `viewer.html` tab, which securely fetches the image byte-stream and renders it.
