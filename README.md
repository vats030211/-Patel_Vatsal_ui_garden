# UI Garden — Web Component Library

A reusable React + TypeScript UI component library, documented and tested with **Storybook**, styled with **styled-components**, and shipped as a **production Docker build** served on `localhost:8083`.

---

## 1. Components Included

| Component | Description |
|---|---|
| `Button` | Clickable button with default/disabled states |
| `Label` | Text label for form elements |
| `Text` | Body text block |
| `Table` | Table wrapper |
| `TableHeader` | Table column headers |
| `TableRow` | Table row |
| `TableCell` | Table cell |
| `TableFooter` | Table footer/summary row |
| `Dropdown` | Select input with options |
| `RadioButton` | Single radio input with label |
| `Img` | Responsive image |
| `HeroImage` | Full-width hero banner with title/subtitle overlay |
| `Card` | Image + title + content card |

Each component lives in `src/components/<ComponentName>/` and contains:

```
ComponentName.tsx          # implementation (styled-components)
ComponentName.stories.tsx  # Storybook stories with controls
ComponentName.types.tsx    # TypeScript prop types
ComponentName.tests.tsx    # Jest + React Testing Library tests
index.ts                   # barrel export
```

Every component supports a **default** and a **disabled** state. When `disabled` is `true`, the component's background visually greys out (`#cccccc`) and the cursor switches to `not-allowed`.

---

## 2. Prerequisites

- [Docker](https://www.docker.com/) installed and running
- (Optional, for local dev without Docker) [Node.js 18+](https://nodejs.org/) and npm

---

## 3. Running the App with Docker (Production Build) — Recommended

This is how the grader/instructor will run the project.

### Step 1 — Build the Docker image

From the project root (the folder containing the `Dockerfile`):

```bash
docker build -t patel_vatsal_ui_garden .
```

> Note: Docker image tags must be lowercase, so the image tag here is `patel_vatsal_ui_garden` even though the project folder and container name use `Patel_Vatsal`.

### Step 2 — Run the container

```bash
docker run -d --name Patel_Vatsal_coding_assignment12 -p 8083:8083 patel_vatsal_ui_garden
```

- Container name: `Patel_Vatsal_coding_assignment12`
- Working directory inside the container: `Patel_Vatsal_ui_garden`
- The container serves the optimized **production build** of the Create React App using the `serve` static file server.

### Step 3 — View the site

Open your browser to:

```
http://localhost:8083
http://127.0.0.1:8083
```

You should see the UI Garden demo page showcasing every component in the library.

### Stopping / removing the container

```bash
docker stop Patel_Vatsal_coding_assignment12
docker rm Patel_Vatsal_coding_assignment12
```

---

## 4. Running Locally Without Docker (Development Mode)

```bash
npm install
npm start
```

This starts the CRA dev server (default port 3000) with hot reload.

To preview the production build locally on port 8083 without Docker:

```bash
npm install
npm run build
npm run serve   # serves ./build on http://127.0.0.1:8083
```

---

## 5. Running Storybook

Storybook is used to browse, document, and interactively test each component in isolation, with controls for props like text and background color.

```bash
npm install
npm run storybook
```

Storybook opens at `http://localhost:6006`.

To build a static, deployable version of Storybook:

```bash
npm run build-storybook
```

Output is written to `storybook-static/`.

---

## 6. Running Tests

Every component has at least two tests:
1. A visibility test — confirms the component renders and is visible.
2. A disabled-state test — confirms the background color changes when `disabled` is `true`, using `jest-styled-components`' `toHaveStyleRule` matcher.

```bash
npm install
npm test
```

Run once (CI mode, no watch):

```bash
CI=true npm test
```

---

## 7. Project Structure

```
Patel_Vatsal_ui_garden/
├── Dockerfile
├── .dockerignore
├── README.md
├── package.json
├── tsconfig.json
├── .storybook/
│   ├── main.ts
│   └── preview.ts
├── public/
│   └── index.html
└── src/
    ├── index.tsx
    ├── App.tsx              # demo page rendering all components
    ├── setupTests.ts
    └── components/
        ├── index.ts         # barrel export of all components
        ├── Button/
        ├── Label/
        ├── Text/
        ├── Table/
        ├── TableHeader/
        ├── TableRow/
        ├── TableCell/
        ├── TableFooter/
        ├── Dropdown/
        ├── RadioButton/
        ├── Img/
        ├── HeroImage/
        └── Card/
```

---

## 8. Technology Stack

- **React 18** + **TypeScript** (via Create React App)
- **Storybook 7** for component documentation and visual testing
- **styled-components** for all component styling and responsive design
- **Jest** + **React Testing Library** + **jest-styled-components** for unit tests
- **Docker** (multi-stage build) for production deployment
- **serve** to host the optimized static production build

---

## 9. Notes on the Dockerfile

The Dockerfile uses a **multi-stage build**:

1. **Build stage** (`node:18-alpine`): installs dependencies and runs `npm run build` to generate an optimized production bundle in `/Patel_Vatsal_ui_garden/build`.
2. **Production stage** (`node:18-alpine`): copies only the built static files from the build stage and serves them with `serve -s build -l 8083`, keeping the final image small and excluding dev dependencies/source code.

This satisfies the requirement that the Dockerfile host a **production build** of the component library, in a working directory named `Patel_Vatsal_ui_garden`, inside a container named `Patel_Vatsal_coding_assignment12`.
