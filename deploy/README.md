# Deploy

A push to `main` runs the CI and, if it passes, GitHub Actions connects to the VPS over SSH and runs [`deploy.sh`](deploy.sh). The script builds the image, starts the container, installs the Caddy site and reloads Caddy.

The VPS already has the infrastructure shared with the other projects: the Docker network `portfolio` and the `portfolio-caddy` container, which owns ports 80 and 443 and the certificates. The new site file is validated first. If it is wrong, the previous one is restored and nothing is reloaded, so the other projects are not affected.

```text
push to main -> ci + e2e -> SSH -> deploy.sh -> portfolio-caddy -> portfolio-web:80
```

## First time

1. DNS: `alexis-cruz.website` and `www` point to the VPS.
2. On the VPS:

   ```bash
   git clone https://github.com/alexiscruz1403/portfolio-web.git ~/apps/portfolio-web
   ```

3. On GitHub, an environment called `production`, limited to `main`:

   | Kind     | Name                  | Value                             |
   | -------- | --------------------- | --------------------------------- |
   | Variable | `VPS_HOST`            | Address of the VPS                |
   | Variable | `VPS_USER`            | SSH user                          |
   | Variable | `VPS_SSH_FINGERPRINT` | Fingerprint of the server key     |
   | Variable | `PUBLIC_URL`          | `https://alexis-cruz.website`     |
   | Secret   | `VPS_SSH_KEY`         | Private key authorized on the VPS |

4. `DEPLOY_ENABLED` set to `true` as a **repository** variable: the condition of the job is evaluated before the environment is loaded.

## Operation

```bash
cd ~/apps/portfolio-web
docker compose -f deploy/docker-compose.yml logs -f web
bash deploy/deploy.sh
```

To go back, revert the commit on `main`: the revert deploys itself.

## Test the image locally

```bash
docker build -t portfolio-web .
docker run --rm -p 8080:80 portfolio-web
BASE_URL=http://localhost:8080 pnpm test:e2e
```
