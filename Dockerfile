# ---------------------------------------------------------------------------
# Stage 1: Build
# Builds the production bundle of the Create React App component library.
# ---------------------------------------------------------------------------
FROM node:18-alpine AS build

# Working directory required by the assignment spec
WORKDIR /Patel_Vatsal_ui_garden

# Install dependencies first (better layer caching)
COPY package.json package-lock.json* ./
RUN npm install

# Copy the rest of the source and build the production bundle
COPY . .
RUN npm run build

# ---------------------------------------------------------------------------
# Stage 2: Serve
# Serves the static production build on port 8083 using the "serve" package.
# ---------------------------------------------------------------------------
FROM node:18-alpine AS production

WORKDIR /Patel_Vatsal_ui_garden

# Install a lightweight static file server
RUN npm install -g serve

# Copy only the production build output from the previous stage
COPY --from=build /Patel_Vatsal_ui_garden/build ./build

EXPOSE 8083

# Serve the production build on 0.0.0.0:8083 (mapped to 127.0.0.1:8083 on the host)
CMD ["serve", "-s", "build", "-l", "8083"]