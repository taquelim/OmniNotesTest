# Omni Notes: end-to-end tests

Automated regression tests for the [Omni Notes](https://github.com/federicoiosue/Omni-Notes) 6.3.1 Android app, written in TypeScript with WebdriverIO, Appium and Mocha.

The scenarios, why they were chosen, what was left out and the bugs found are in [docs/test-scenarios.pdf](docs/test-scenarios.pdf).

## What you need

| Tool | Version | Why |
|---|---|---|
| Node.js | 24.22.1 or later, below 25 | Runs WebdriverIO and Appium |
| Java JDK | 17 or later (tested with 21) | Used by the Android tools and the Allure report. The tests have no Java code |
| Android SDK | platform-tools, build-tools and emulator | Runs the app |
| Android emulator | Android 13 (API 33) | The version the app targets |

Two environment variables must be set: `ANDROID_HOME` (the Android SDK folder) and `JAVA_HOME` (the JDK folder).

You do not need to install Appium: it comes with the project and starts and stops by itself.

The project was built and tested on Windows 10. It should also work on macOS and Linux, but that was not tested.

## 1. Create the emulator (once)

**With Android Studio:** open *Device Manager*, create a *Pixel 6* and choose the *API 33* image with *Google APIs*.

**Or in PowerShell, without Android Studio.** This needs the [Android command-line tools](https://developer.android.com/studio#command-line-tools-only) extracted to `%ANDROID_HOME%\cmdline-tools\latest`:

```powershell
$bin = "$env:ANDROID_HOME\cmdline-tools\latest\bin"
& "$bin\android.exe" --no-metrics sdk install "platform-tools" "emulator" "platforms;android-33" "build-tools;37.0.0" "system-images;android-33;google_apis;x86_64"
'no' | & "$bin\avdmanager.bat" create avd -n Pixel_6_API_33 -k '"system-images;android-33;google_apis;x86_64"' -d pixel_6
```

## 2. Start the emulator

Start it from Android Studio, or with the command below, and wait for the Android home screen:

```powershell
& "$env:ANDROID_HOME\emulator\emulator.exe" -avd Pixel_6_API_33
```

Keep only this emulator running, with no other Android device connected.

## 3. Run the tests

In the project folder:

```
npm ci
npm run apk
npm test
```

- `npm ci` installs the dependencies.
- `npm run apk` downloads the official APK to `app/` and checks that it is the right file.
- `npm test` installs the app on the emulator and runs the 15 tests, in about 6 minutes.

Expected result: `5 passed, 5 total` (5 spec files). One test is marked `[known bug]`: it passes while the bug exists in the app.

To run one file only:

```
npm test -- --spec ./test/specs/notes.spec.ts
```

> The tests clear the app's data before each scenario. Do not run them on a phone where you use Omni Notes.

## 4. See the report

```
npm run report
```

Opens the Allure report in the browser, with a screenshot for each failure. Press Ctrl+C to close it.

## Project structure

```
test/specs/         The scenarios
test/pageobjects/   One file per screen: its elements and actions
test/support/       Shared helpers: clean start, selectors, known bugs
scripts/            APK download
docs/               Scenario document and bug screenshots
wdio.conf.ts        WebdriverIO, Appium and report settings
```

Every test starts with a clean app, so the tests do not depend on each other or on their order.

## If something goes wrong

| Problem | What to do |
|---|---|
| `APK not found` | Run `npm run apk` |
| No device found | Check that `adb devices` lists the emulator as `device` |
| `ANDROID_HOME` or `JAVA_HOME` not set | Set the variable and open a new terminal |
| `The app did not open, trying once more` | Only a warning: the app sometimes freezes while opening, and the setup step tries a second time |
| Slow or unstable runs | Close other programs: the emulator needs about 3 GB of free memory |

The complete Appium log is in `logs/appium.log`.
