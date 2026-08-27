---
schema: living-repo-map/v1
slice: frontend-themes
default_branch: main
map_entry: repo-map/index.html
peeked_paths:
  - docs/pull_request_template.md
in_scope:
  - js/apps/admin-ui
  - js/apps/account-ui
  - js/apps/create-keycloak-theme
  - js/apps/keycloak-server
  - js/libs/ui-shared
  - js/libs/keycloak-admin-client
  - js/themes-vendor
  - js/package.json
  - js/pnpm-workspace.yaml
  - js/pnpm-lock.yaml
  - js/eslint.config.js
  - js/tsconfig.json
  - js/tsconfig.eslint.json
  - js/pom.xml
  - js/README.md
  - js/CODING_GUIDELINES.md
  - js/util
  - themes
out_of_scope:
  - services
  - rest
  - model
  - quarkus
  - server-spi
  - server-spi-private
  - core
  - common
  - operator
  - adapters
  - federation
  - crypto
  - saml-core
  - scim
  - ssf
  - authz
  - authzen
  - boms
  - dependencies
  - distribution
  - integration
  - misc
  - test-framework
  - tests
  - testsuite
  - docs
---

# Living repo map: frontend slice

A nested living-repo-map clone was not present in this checkout. If introduced, it remains outside this slice.

## flows

- id: `FLOW-01`
  title: Browser delivery flows
  paths: [`js/apps/admin-ui/src/main.tsx`, `js/apps/admin-ui/src/routes.tsx`, `js/apps/account-ui/src/main.tsx`, `js/apps/account-ui/src/root/Root.tsx`, `js/apps/account-ui/src/routes.tsx`, `themes/src/main/resources/theme/base/login/template.ftl`, `themes/src/main/resources/theme/base/login/login.ftl`, `themes/src/main/resources/theme/keycloak.v2/login/theme.properties`]
  touches: Admin SPA composition, account SPA composition, and login Freemarker composition.
  notes: The consoles use React; login pages are server-rendered templates. Do not treat them as one routing system.
  kickoff:
    ```text
    Read MAP.md and repo-map/flows.html. Trace one named browser flow using only its listed paths and direct in-scope imports. Report the exact composition seam before changing product code; do not cross into Java backends.
    ```

## inventory

- id: `INV-01`
  title: Frontend packages and public surfaces
  paths: [`js/apps/admin-ui/package.json`, `js/apps/account-ui/package.json`, `js/libs/ui-shared/package.json`, `js/libs/ui-shared/src/main.ts`, `js/libs/keycloak-admin-client/package.json`, `js/libs/keycloak-admin-client/src/client.ts`, `js/libs/keycloak-admin-client/src/resources/resource.ts`, `js/apps/create-keycloak-theme/create.js`, `js/apps/create-keycloak-theme/templates/package.json.mu`, `js/apps/keycloak-server/scripts/start-server.js`, `js/themes-vendor/package.json`, `js/themes-vendor/rollup.config.js`]
  touches: Package contracts, exported shared UI, admin resource registration, theme scaffolding, local server startup, and vendor bundling.
  notes: Ignore generated outputs, installed dependencies, and Maven/Node build targets when identifying source ownership.
  kickoff:
    ```text
    Read MAP.md and repo-map/inventory.html. Start from the named package entry and keep changes inside that package plus direct in-scope consumers. Verify any public export or resource registration with package-local tests.
    ```

## ui-routes

- id: `ROUTE-01`
  title: Admin feature route registries
  paths: [`js/apps/admin-ui/src/routes.tsx`, `js/apps/admin-ui/src/authentication/routes.ts`, `js/apps/admin-ui/src/clients/routes.ts`, `js/apps/admin-ui/src/realm-settings/routes.ts`, `js/apps/admin-ui/src/user/routes.ts`, `js/apps/admin-ui/src/page/routes.tsx`, `js/apps/admin-ui/src/realm/RealmRoutes.tsx`]
  touches: `AppRouteObject`, access handles, route composition, declarative page routes, and realm navigation.
  notes: The top-level registry composes feature arrays; route components live behind those registries.
  kickoff:
    ```text
    Read MAP.md and repo-map/routes.html. For an admin route change, begin at js/apps/admin-ui/src/routes.tsx, identify the owning feature registry, and preserve AppRouteObject access metadata. Touch only that registry and directly imported admin route components/tests.
    ```

- id: `ROUTE-02`
  title: Account route registry
  paths: [`js/apps/account-ui/src/routes.tsx`, `js/apps/account-ui/src/root/Root.tsx`]
  touches: Index route, account-security routes, applications, groups, organizations, resources, and extensible content.
  notes: Routes are lazy-loaded from one registry and rendered under the account root.
  kickoff:
    ```text
    Read MAP.md and repo-map/routes.html. Start at js/apps/account-ui/src/routes.tsx and js/apps/account-ui/src/root/Root.tsx. Keep route strings, lazy imports, and root navigation aligned; add or update account-ui tests for behavior.
    ```

## workspace

- id: `WORK-01`
  title: JS workspace and theme delivery
  paths: [`js/package.json`, `js/pnpm-workspace.yaml`, `js/pom.xml`, `js/apps/admin-ui/package.json`, `js/apps/account-ui/package.json`, `js/themes-vendor/package.json`, `js/themes-vendor/rollup.config.js`, `js/themes-vendor/scripts/rewrite-imports.js`, `js/apps/keycloak-server/scripts/start-server.js`, `js/apps/create-keycloak-theme/create.js`, `js/CODING_GUIDELINES.md`]
  touches: Workspace membership, Wireit dependencies, Maven bridge, console theme outputs, vendor assets, and developer entry points.
  notes: Validate package-level effects only. Never compile or install the whole monorepo for work initiated from this map.
  kickoff:
    ```text
    Read MAP.md and repo-map/workspace.html. Change only the named JS workspace/package configuration edge. Explain which Wireit dependency or theme output changes and verify with the smallest package-level command available.
    ```

## blast-radius

- id: `BR-01`
  title: Admin route registration
  paths: [`js/apps/admin-ui/src/routes.tsx`, `js/apps/admin-ui/src/clients/routes.ts`]
  touches: `routes`, `AppRouteObject`, one feature registry, and directly imported route components.
  notes: Access handles are part of the route contract.
  kickoff:
    ```text
    Read MAP.md, repo-map/routes.html, and repo-map/blast-radius.html. Inspect admin route registration beginning at js/apps/admin-ui/src/routes.tsx and js/apps/admin-ui/src/clients/routes.ts. Keep the change to one feature route family and preserve access handles; add focused admin-ui tests.
    ```

- id: `BR-02`
  title: Account route surface
  paths: [`js/apps/account-ui/src/routes.tsx`, `js/apps/account-ui/src/root/Root.tsx`]
  touches: `routes`, `ContentRoute`, root navigation, and lazy page imports.
  notes: Route additions must remain discoverable from the account shell.
  kickoff:
    ```text
    Read MAP.md, repo-map/routes.html, and repo-map/blast-radius.html. Inspect the account route surface in js/apps/account-ui/src/routes.tsx and js/apps/account-ui/src/root/Root.tsx. Keep route declarations and navigation consistent and cover new behavior in account-ui tests.
    ```

- id: `BR-03`
  title: Login rendering contract
  paths: [`themes/src/main/resources/theme/base/login/template.ftl`, `themes/src/main/resources/theme/base/login/login.ftl`, `themes/src/main/resources/theme/keycloak.v2/login/theme.properties`]
  touches: `registrationLayout`, login slots, asset declarations, and inherited classes.
  notes: Base template edits affect every inheriting login theme.
  kickoff:
    ```text
    Read MAP.md, repo-map/flows.html, and repo-map/blast-radius.html. Trace registrationLayout from the base login template into login.ftl and the keycloak.v2 theme properties. Bound any change to this rendering contract and check all affected login states.
    ```

- id: `BR-04`
  title: Theme resource macro synchronization
  paths: [`themes/src/main/resources/theme/base/login/theme-resources.ftl`, `themes/src/main/resources-community/theme/base/account/theme-resources.ftl`, `themes/src/main/resources-community/theme/base/admin/theme-resources.ftl`]
  touches: `renderStyles`, `renderScripts`, `renderFavicons`, and their synchronized copies.
  notes: The files explicitly require synchronization; a one-copy edit is incomplete.
  kickoff:
    ```text
    Read MAP.md and repo-map/blast-radius.html. Compare all three listed theme-resources.ftl files before editing. Keep renderStyles, renderScripts, and renderFavicons synchronized and test the exact generated tags affected.
    ```

- id: `BR-05`
  title: Admin-client resource wiring
  paths: [`js/libs/keycloak-admin-client/src/client.ts`, `js/libs/keycloak-admin-client/src/resources/resource.ts`, `js/libs/keycloak-admin-client/src/resources/users.ts`, `js/libs/keycloak-admin-client/src/resources/clients.ts`, `js/libs/keycloak-admin-client/src/resources/realms.ts`, `js/libs/keycloak-admin-client/src/resources/organizations.ts`, `js/libs/keycloak-admin-client/src/resources/authenticationManagement.ts`]
  touches: `KeycloakAdminClient`, resource constructor registration, `Resource.makeRequest`, and one resource family.
  notes: New request paths require matching tests inside the admin-client package.
  kickoff:
    ```text
    Read MAP.md, repo-map/inventory.html, and repo-map/blast-radius.html. Start at KeycloakAdminClient and Resource.makeRequest, then follow exactly one listed resource family. Keep registration, request typing, and package tests aligned.
    ```

- id: `BR-06`
  title: Shared UI public surface
  paths: [`js/libs/ui-shared/src/main.ts`, `js/libs/ui-shared/src/context/KeycloakContext.tsx`, `js/apps/admin-ui/src/main.tsx`, `js/apps/account-ui/src/main.tsx`]
  touches: Shared barrel exports, `KeycloakProvider`, and direct console consumers.
  notes: A shared export can affect both consoles; do not move console-specific behavior into the library.
  kickoff:
    ```text
    Read MAP.md, repo-map/inventory.html, and repo-map/blast-radius.html. Trace the shared symbol from js/libs/ui-shared/src/main.ts to direct admin/account consumers. Keep app-specific behavior in its app and run focused library and consumer checks.
    ```

- id: `BR-07`
  title: JS delivery graph
  paths: [`js/package.json`, `js/pnpm-workspace.yaml`, `js/apps/admin-ui/package.json`, `js/apps/account-ui/package.json`, `js/apps/keycloak-server/scripts/start-server.js`]
  touches: `wireit.build`, workspace membership, console output paths, and Vite development proxy variables.
  notes: This is JS delivery configuration, not authority to change the Java distribution.
  kickoff:
    ```text
    Read MAP.md, repo-map/workspace.html, and repo-map/blast-radius.html. Identify one concrete edge in the JS Wireit or development-server graph. Change only the listed JS configuration/package files and validate at package level without compiling the monorepo.
    ```
