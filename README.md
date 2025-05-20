# React Tour Booking Demo App

A demo application showcasing the features of the AJAX Form Generation Library in a real-world scenario: booking and reviewing guided tours. This app demonstrates multi-step forms, conditional logic, dynamic AJAX fields, modular validation, and form state persistence.

[This project on GitLab](https://gitlab.fel.cvut.cz/ilienvik/reacttourdemo)

[AJAX Form Generation Library on GitLab](https://gitlab.fel.cvut.cz/ilienvik/ajax_library)

---
## What’s Included

- React app with two demo forms: **Tour Booking** and **Review Submission**
- Integration using the `useFormGenerator` hook
- Dynamic `select`, `radio`, and `autocomplete` fields
- Form layout templates with step navigation and progress bar
- Custom and asynchronous validation
- Express-based mock API server
- Playwright performance testing

---

## Getting Started
### 0. Build the library
This app expects the form generation library to be locally linked or already built into node_modules.

from library:
```bash
cd ../dynamic-form-library
npm run build
npm pack
```

### 1. Install Dependencies

If library's tgz is on new path, manually remove old one from package.json or uninstall existing package:
```bash 
npm uninstall dynamic-form-library
```
Install dependencies:
```bash
npm install 
```
Check import path of library's tgz and install it:
```bash
cd ../react-tour-demo
npm install ../dynamic-form-library/dynamic-form-library-*.tgz  
```
## 2. Run the App

```bash 
   npm run build
   npm run start:mock-server
   npm run preview
```
This will run the app at http://localhost:4173.

###  Run Performance Tests
This project includes Playwright-based performance tests simulating form submissions under load.
When app is started run:
```bash
    npm run test:playwright
```
You can configure user count, batching, and timing inside playwright-tests folder.