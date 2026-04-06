# why i made zen focus--- not here (it's just a manual)
This repo just discusses how to run the code. To find out why I think 99% of modern productivity apps destroy your cognitive sovereignty and here i am not fixing that yet :()

![image](zenfocus.png)

Basically, this is what I build when I have a 20-minute break and need a tool that enforces pure Stoic discipline. No logins. No telemetry. Just a hyper-minimalist timer with a tactile dark/light mode so you can actually get to work.

If you have **questions** at any point, or want to talk vanilla JS architecture, hmu(but where right?).

### The Stack
I didn't use React, Next.js, or any heavy frameworks. This is strictly:
* HTML5
* CSS3 (Tactile, minimal styling)
* Vanilla JS

### Option A: Run as a Persistent Desktop App (Recommended)
This gives you a floating, borderless window that won't disappear when you click your screen. 
1. Clone the repo and open `index.html` in Chrome/Edge/Brave.
2. Click the browser's **Three Dots (⋮) > Save and share > Create shortcut...**
3. **CRITICAL:** Check the box that says **"Open as window"**. 
4. Click **Create** and pin it to your taskbar/dock.

### Option B: Install as a Chrome Extension
If you prefer the classic browser popup workflow:
1. Clone this repository to your local machine.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Toggle **Developer mode** ON in the top right corner.
4. Click **Load unpacked** in the top left and select the folder you just cloned.
5. Click the puzzle piece icon in Chrome and pin **Zen Focus** to your toolbar.

*(Note: Because of how Chrome handles memory, the extension popup will intentionally close/hide itself if you click on a different tab or your desktop).*

go on :)