# Crofton Place Apartments Website

Premium animated apartment rental website for Crofton Place Apartments.

## Run locally on Windows

1. Extract the ZIP.
2. Open **Command Prompt**.
3. Go to the project folder that contains `package.json`:

```cmd
cd /d C:\Users\INVERGO\Downloads\crofton-place-apartments-website\gsap-animate-template
```

4. Install dependencies from the public npm registry:

```cmd
npm.cmd config set registry https://registry.npmjs.org/
npm.cmd install --legacy-peer-deps
```

5. Run the website:

```cmd
npm.cmd run dev
```

6. Open the link shown in terminal, usually:

```text
http://localhost:3000
```

## Important

Do not run `npm install` in the outer ZIP folder. Run commands only inside `gsap-animate-template`, where `package.json` exists.

This version removes video and uses only images for cinematic scroll animation.
