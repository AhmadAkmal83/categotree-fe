FROM node:24.14.0-trixie-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    bash git \
    && rm -rf /var/lib/apt/lists/*

COPY --chown=node:node .docker/build/config/.bashrc /home/node/.bashrc
COPY --chown=node:node .docker/build/config/.bash_aliases /home/node/.bash_aliases

WORKDIR /srv/categotree-fe

# Use existing non-root user (UID/GID=1000) created by node:24.14.0-trixie-slim
USER node
