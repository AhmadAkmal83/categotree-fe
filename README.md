# Hierarchical Tree Management Sandbox (frontend)

Implementation for localized and accessible hierarchical tree management view, with guards against circular referencing and exceeding maximum depth.

**Vuetify v4.0.1** project, containerized using **Docker** with support for **Node 24.14** and **Nginx 1.29**.

#### Table of Contents:

- **TL;DR**
- **Running The Application**
    - Prerequisites, Build & Run, Shell Access, Stop
- **Interacting With The Application**
    - Web Access
- **Notes**
    - Create a Shell Alias

---

## TL;DR

```bash
git clone https://github.com/AhmadAkmal83/categotree-fe.git
cd categotree-fe
cp .env.example .env && cp .docker/.env.example .docker/.env
docker compose --env-file .docker/.env up -d --build
docker compose --env-file .docker/.env exec categotree-fe-app bash

# Now that you are in the container's shell:
npm install
npm run build
```

The application should now be reachable from [http://localhost:9999](http://localhost:9999) and connectivity with the backend can be checked from [http://localhost:9999/health](http://localhost:9999/health)

---

## Running The Application

### Prerequisites

- Docker Desktop or Docker Engine + Compose plugin.

### Build & Run

Consider adding a bash alias to `docker compose --env-file .docker/.env` as shown later in the **Notes** section.

**Step 1:** Clone the repository

```bash
git clone https://github.com/AhmadAkmal83/categotree-fe.git
# Or using SSH: git clone git@github.com:AhmadAkmal83/categotree-fe.git

cd categotree-fe
```

**Step 2:** Create Docker environment files
```bash
cp .docker/.env.example .docker/.env
```

**Step 3:** Build & Start the Containers
```bash
docker compose --env-file .docker/.env up -d --build
```

The first build might take a while because the following images will be downloaded and used to build the final image:

- node:24.14.0-trixie-slim (76.69 MB ~ 83.33 MB)
- nginx:1.29.6-alpine-slim (5.24 MB ~ 5.47 MB)

**Step 4:** Install Dependencies & Setup
```bash
docker compose --env-file .docker/.env exec categotree-fe-app npm install

docker compose --env-file .docker/.env exec categotree-fe-app npm run build
```

### Shell Access

Access the Container's Shell:
```bash
docker compose --env-file .docker/.env exec categotree-fe-app bash
```
*shell will open directly inside the project folder `/srv/categotree-fe` as user `node`*

**Available Container Aliases:**
Once inside the container's shell, you can use these baked-in aliases to speed up development:

- `ll` -> `ls -alF`
- `npmi` -> `npm install`
- `npmid` -> `npm install --save-dev`
- `npmd` -> `npm run dev` (Starts the Vite HMR server)
- `npmb` -> `npm run build` (Builds to the dist folder)
- `npml` -> `npm run lint`
- `npmlf` -> `npm run lint:fix`

### Stop

Stop all containers:
```bash
docker compose --env-file .docker/.env down
```

---

## Interacting With The Application
### Web Access

- HMR build (Development): Requires `npm run dev` to be *active* in the container's shell.
    - Home: [http://localhost:8888](http://localhost:8888)
    - Health: [http://localhost:8888/health](http://localhost:8888/health)
- Static build (Production): Requires running `npm run build` at least once from the container's shell
    - Home: [http://localhost:9999](http://localhost:9999)
    - Health: [http://localhost:9999/health](http://localhost:9999/health)

*Both external ports can be customized via `PROD_PORT` and `DEV_PORT` in `.docker/.env`. If you change `DEV_PORT`, you must also update `server.hmr.clientPort` in `vite.config.mjs` to match your new port so live-reloading continues to work!*

---

## Notes

### Create a Shell Alias

Creating an alias is highly recommended if you will be issuing these commands frequently. Choose **one** of the options below:

#### Option 1: Standard Alias
Use this if you will only run commands while already inside the project folder.

```bash
# Determine the correct config file based on the current shell
CONFIG_FILE=$([ -n "$ZSH_VERSION" ] && echo "$HOME/.zshrc" || echo "$HOME/.bashrc")

# Add the alias
echo 'alias docc="docker compose --env-file .docker/.env"' >> "$CONFIG_FILE"

# Reload the configuration to apply the alias immediately
source "$CONFIG_FILE"
```

#### Option 2: Global Alias
Use this if you want the alias to automatically navigate to the project folder so you can run `docc` from anywhere on your computer.

```bash
# Determine the correct config file based on the current shell
CONFIG_FILE=$([ -n "$ZSH_VERSION" ] && echo "$HOME/.zshrc" || echo "$HOME/.bashrc")

# IMPORTANT: Replace /ABSOLUTE/PATH/TO/PROJECT with your actual directory path!
echo 'alias docc="cd /ABSOLUTE/PATH/TO/PROJECT && docker compose --env-file .docker/.env"' >> "$CONFIG_FILE"

# Reload the configuration to apply the alias immediately
source "$CONFIG_FILE"
```

After adding the alias, you will be able to issue commands like `docc up -d`, `docc down`, etc.
