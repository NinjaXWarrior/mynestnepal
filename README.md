
[![Test the web app and deploy on vps](https://github.com/Nest-Nepal/nest-nepal/actions/workflows/vps_deploy.yml/badge.svg?branch=production)](https://github.com/Nest-Nepal/nest-nepal/actions/workflows/vps_deploy.yml)


#### Guide:

1. Requires latest versions of `pnpm` and `nodejs`.
2. If you're using `(nix)`, run `nix develop` to enter a development shell.
3. The packages inside `flake.nix` are strictly pinned `Node.js version 22` or newer.

#### web dev env:

##### The following workflows explains how deploy on vps works. 

```mermaid
graph TD
    A[Push to production branch] -->|Trigger| B[GitHub Actions: build job]
    B --> C[Checkout repository]
    C --> D[Install Nix package manager]
    D --> E[Install Node.js and pnpm]
    E --> F[Fetch dummy JSON data]
    F --> G[Install dependencies and build]
    G -->|Success| H[GitHub Actions: deploy job]
    G -->|Fail| Z[Stop workflow]
    H --> I[SSH to VPS]
    I --> J[Run deployer.sh]
    J --> K[Check and kill existing process]
    K --> L[Pull latest changes from production]
    L --> M[Install dependencies]
    M --> N[Build website]
    N -->|Success| O[Start website]
    N -->|Fail| P[Revert to previous commit and rebuild]
    P --> Q[Build website again]
    Q -->|Success| O[Start website]
    Q -->|Fail| R[Log build failure]
    J --> S[Run whmcsapi.sh]
    S --> T[Create output directory]
    T --> U[Backup existing JSON file]
    U --> V[Send API request to fetch data]
    V -->|Success| W[Save response to JSON file]
    V -->|Fail| X[Log error and restore backup]

```
