# Docker builds

Set public frontend settings as Docker build arguments:

```sh
docker build \
  --build-arg PUBLIC_URL=https://dev-accounts.irpsc.com \
  --build-arg NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PUBLIC_PROJECT_ID \
  -t paradise-sso-web .
```

PUBLIC_URL is the frontend HTTPS origin and enables its HSTS header. `.env` files are intentionally excluded from the image build; secrets must remain outside the image. The runtime server listens on `0.0.0.0:3000`. Set `API_ORIGIN` in the container environment, for example with `docker run --env API_ORIGIN=https://apidev-accounts.irpsc.com ...`. Recreate the container when changing the API destination.

Dependency installation uses the lockfile and five network retries. For a registry blocked on the deployment host, set the optional `NPM_CONFIG_REGISTRY` build argument to an approved reachable registry; its default is `https://registry.npmjs.org/`. Package integrity checks remain enabled. A dependency deprecation warning alone does not fail the build.

For independent Dokploy deployment, use this repository's `./docker-compose.yml`. Set API_ORIGIN, PUBLIC_URL and NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID in Dokploy's Environment panel. Compose passes API_ORIGIN to the running container and passes the public frontend settings as build arguments. Optional NPM_CONFIG_REGISTRY is forwarded too. Route the frontend HTTPS domain to service `web`, port `3000`. The external `dokploy-network` must exist. Deploy the backend separately. Prefer a unique backend hostname on the shared Docker network, such as the backend Compose API container name. A generic name like `api` can resolve to multiple projects on that network. For a Dokploy Application that builds the Dockerfile directly, set API_ORIGIN in the runtime environment. Set PUBLIC_URL and NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID under Build-time Arguments. No sibling backend checkout or backend secrets are required.
