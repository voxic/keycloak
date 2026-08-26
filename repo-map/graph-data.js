window.REPO_MAP = {
  "title": "Keycloak living repository map",
  "scope": "browser authentication flow, Authenticator/RequiredAction/IdentityProvider/FormAction SPIs, admin-ui routes, Identity Brokering API, Organizations Admin API, AUTH_SESSION_ID sticky route, initiating_idp logout",
  "nodes": [
    {
      "id": "browser-flow",
      "title": "browser (basic-flow)",
      "kind": "flow",
      "path": "server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java",
      "notes": "BROWSER_FLOW alias. browserFlow() builds the built-in graph. RealmManager.addFlows() creates it when a realm has no flows.",
      "kickoff": "Read MAP.md id browser-flow and repo-map/auth-flows.html. Do not change DefaultAuthenticationFlows unless a cited deprecation requires it. Never invent files."
    },
    {
      "id": "exec-cookie",
      "title": "auth-cookie",
      "kind": "execution",
      "requirement": "ALTERNATIVE",
      "priority": 10,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/CookieAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/CookieAuthenticatorFactory.java"
    },
    {
      "id": "exec-spnego",
      "title": "auth-spnego",
      "kind": "execution",
      "requirement": "DISABLED",
      "priority": 20,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/SpnegoAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/SpnegoAuthenticatorFactory.java",
      "notes": "DISABLED by default. Migration with Kerberos required credentials promotes it to ALTERNATIVE."
    },
    {
      "id": "exec-idp-redirector",
      "title": "identity-provider-redirector",
      "kind": "execution",
      "requirement": "ALTERNATIVE",
      "priority": 25,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/IdentityProviderAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/IdentityProviderAuthenticatorFactory.java",
      "notes": "Inserted by addIdentityProviderAuthenticator()."
    },
    {
      "id": "flow-organization",
      "title": "Organization",
      "kind": "flow",
      "requirement": "ALTERNATIVE",
      "priority": 26,
      "path": "server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java",
      "notes": "addOrganizationBrowserFlowStep(). Feature.ORGANIZATION, skipped on master realm."
    },
    {
      "id": "flow-conditional-org",
      "title": "Browser - Conditional Organization",
      "kind": "flow",
      "requirement": "CONDITIONAL",
      "priority": 10,
      "path": "server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java"
    },
    {
      "id": "exec-cond-user-org",
      "title": "conditional-user-configured",
      "kind": "execution",
      "requirement": "REQUIRED",
      "priority": 10,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticatorFactory.java"
    },
    {
      "id": "exec-organization",
      "title": "organization",
      "kind": "execution",
      "requirement": "ALTERNATIVE",
      "priority": 20,
      "path": "services/src/main/java/org/keycloak/organization/authentication/authenticators/browser/OrganizationAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/organization/authentication/authenticators/browser/OrganizationAuthenticatorFactory.java"
    },
    {
      "id": "flow-forms",
      "title": "forms",
      "kind": "flow",
      "requirement": "ALTERNATIVE",
      "priority": 30,
      "path": "server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java",
      "notes": "LOGIN_FORMS_FLOW. Username, password, OTP and other auth forms."
    },
    {
      "id": "exec-username-password",
      "title": "auth-username-password-form",
      "kind": "execution",
      "requirement": "REQUIRED",
      "priority": 10,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/UsernamePasswordForm.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/UsernamePasswordFormFactory.java"
    },
    {
      "id": "flow-conditional-2fa",
      "title": "Browser - Conditional 2FA",
      "kind": "flow",
      "requirement": "CONDITIONAL",
      "priority": 20,
      "path": "server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java"
    },
    {
      "id": "exec-cond-user-2fa",
      "title": "conditional-user-configured",
      "kind": "execution",
      "requirement": "REQUIRED",
      "priority": 10,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticatorFactory.java"
    },
    {
      "id": "exec-cond-credential",
      "title": "conditional-credential",
      "kind": "execution",
      "requirement": "REQUIRED",
      "priority": 20,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalCredentialAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalCredentialAuthenticatorFactory.java",
      "notes": "Added only when Feature.PASSKEYS is enabled."
    },
    {
      "id": "exec-otp",
      "title": "auth-otp-form",
      "kind": "execution",
      "requirement": "ALTERNATIVE",
      "priority": 30,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/OTPFormAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/OTPFormAuthenticatorFactory.java"
    },
    {
      "id": "exec-webauthn",
      "title": "webauthn-authenticator",
      "kind": "execution",
      "requirement": "DISABLED",
      "priority": 40,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/WebAuthnAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/WebAuthnAuthenticatorFactory.java",
      "notes": "Added only when Feature.WEB_AUTHN is enabled."
    },
    {
      "id": "exec-recovery",
      "title": "auth-recovery-authn-code-form",
      "kind": "execution",
      "requirement": "DISABLED",
      "priority": 50,
      "path": "services/src/main/java/org/keycloak/authentication/authenticators/browser/RecoveryAuthnCodesFormAuthenticator.java",
      "factory": "services/src/main/java/org/keycloak/authentication/authenticators/browser/RecoveryAuthnCodesFormAuthenticatorFactory.java",
      "notes": "Added only when Feature.RECOVERY_CODES is enabled."
    },
    {
      "id": "runtime-processor",
      "title": "AuthenticationProcessor",
      "kind": "runtime",
      "path": "services/src/main/java/org/keycloak/authentication/AuthenticationProcessor.java",
      "notes": "createFlowExecution() maps basic-flow to DefaultAuthenticationFlow."
    },
    {
      "id": "runtime-default-flow",
      "title": "DefaultAuthenticationFlow",
      "kind": "runtime",
      "path": "services/src/main/java/org/keycloak/authentication/DefaultAuthenticationFlow.java",
      "notes": "processFlow() walks REQUIRED then ALTERNATIVE children. Looks up AuthenticatorFactory by provider id."
    },
    {
      "id": "runtime-resolver",
      "title": "AuthenticationFlowResolver",
      "kind": "runtime",
      "path": "server-spi-private/src/main/java/org/keycloak/models/utils/AuthenticationFlowResolver.java",
      "notes": "resolveBrowserFlow(): requested override, then client binding, then realm.getBrowserFlow()."
    },
    {
      "id": "spi-authenticator",
      "title": "Authenticator SPI",
      "kind": "spi",
      "path": "server-spi-private/src/main/java/org/keycloak/authentication/Authenticator.java",
      "kickoff": "Authenticator SPI inventory. Do not add a new SPI. Never invent files."
    },
    {
      "id": "spi-authenticator-factory",
      "title": "AuthenticatorFactory",
      "kind": "spi",
      "path": "server-spi-private/src/main/java/org/keycloak/authentication/AuthenticatorFactory.java"
    },
    {
      "id": "spi-required-action",
      "title": "RequiredActionProvider",
      "kind": "spi",
      "path": "server-spi-private/src/main/java/org/keycloak/authentication/RequiredActionProvider.java",
      "kickoff": "Required Action SPI inventory. Never invent files."
    },
    {
      "id": "spi-identity-provider",
      "title": "IdentityProvider",
      "kind": "spi",
      "path": "server-spi-private/src/main/java/org/keycloak/broker/provider/IdentityProvider.java",
      "kickoff": "Identity Provider SPI inventory. Social SocialProviderSpi is out of scope. Never invent files."
    },
    {
      "id": "spi-form-action",
      "title": "FormAction",
      "kind": "spi",
      "path": "server-spi-private/src/main/java/org/keycloak/authentication/FormAction.java",
      "kickoff": "FormAction SPI. Registration form flow, not browser flow. Never invent files."
    },
    {
      "id": "route-authentication",
      "title": "/:realm/authentication",
      "kind": "route",
      "path": "js/apps/admin-ui/src/authentication/routes/Authentication.tsx",
      "kickoff": "admin-ui Authentication console routes only. Never invent files."
    },
    {
      "id": "route-idp",
      "title": "/:realm/identity-providers",
      "kind": "route",
      "path": "js/apps/admin-ui/src/identity-providers/routes/IdentityProviders.tsx",
      "kickoff": "admin-ui Identity provider console routes only. Never invent files."
    },
    {
      "id": "route-orgs",
      "title": "/:realm/organizations",
      "kind": "route",
      "path": "js/apps/admin-ui/src/organizations/routes/Organizations.tsx",
      "kickoff": "admin-ui Organizations console routes only. Never invent files."
    },
    {
      "id": "ts-admin-client",
      "title": "keycloak-admin-client",
      "kind": "client",
      "path": "js/libs/keycloak-admin-client/src/client.ts"
    },
    {
      "id": "hotspot-brokering",
      "title": "Identity Brokering API V1/V2",
      "kind": "hotspot",
      "path": "services/src/main/java/org/keycloak/services/resources/IdentityBrokerService.java",
      "notes": "GET retrieveTokenV1 vs POST retrieveTokenV2 on /realms/{realm}/broker/{alias}/token.",
      "kickoff": "Read MAP.md hotspot-brokering, repo-map/blast-radius.html article A, and repo-map/graph.json. Stay inside the blast radius those files describe.\n\nGoal: migrate remaining V1 Identity Brokering token retrieval (GET /realms/{realm}/broker/{alias}/token + broker read-token) toward V2 POST (identity-brokering-api:v2, confidential client, external.token.enabled). Do not invent files. If you must touch something outside MAP.md, add it to MAP.md in the same PR with one line why.\n\nDo not compile the whole project. Do not run the full testsuite."
    },
    {
      "id": "hotspot-orgs-getall",
      "title": "Organizations getAll() vs list()",
      "kind": "hotspot",
      "path": "integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationsResource.java",
      "notes": "Java admin client getAll() deprecated. Replacement list(first, max).",
      "kickoff": "Read MAP.md hotspot-orgs-getall and repo-map/blast-radius.html article B.\n\nGoal: remaining Java admin-client getAll() callers for Organizations / OrganizationMembers. Replacement is list(first, max). TS admin-ui already paginates. Do not invent files. Do not compile the whole project."
    },
    {
      "id": "hotspot-auth-session-route",
      "title": "AUTH_SESSION_ID route suffix",
      "kind": "hotspot",
      "path": "services/src/main/java/org/keycloak/services/managers/AuthenticationSessionManager.java",
      "notes": "setAuthSessionCookie() encodes via StickySessionEncoderProvider. Route attach is deprecated, still default true.",
      "kickoff": "Read MAP.md hotspot-auth-session-route, repo-map/blast-radius.html article C, and repo-map/graph.json first. Treat those as the architecture.\n\nGoal: remaining callers and docs that still require the AUTH_SESSION_ID route suffix for sticky sessions. Default is still attach-route=true; disable via spi-sticky-session-encoder--infinispan--should-attach-route=false (or remote). Stay inside the blast radius listed. Every file changed should already appear in MAP.md or be a direct caller of a path in it. If you must touch something outside, add it to MAP.md in the same PR with one line why.\n\nDo not invent files. Do not compile the whole project. Do not run the full testsuite."
    },
    {
      "id": "sticky-encoder",
      "title": "StickySessionEncoderProvider",
      "kind": "spi",
      "path": "server-spi-private/src/main/java/org/keycloak/sessions/StickySessionEncoderProvider.java"
    },
    {
      "id": "sticky-encoder-infinispan",
      "title": "InfinispanStickySessionEncoderProviderFactory",
      "kind": "runtime",
      "path": "model/infinispan/src/main/java/org/keycloak/models/sessions/infinispan/InfinispanStickySessionEncoderProviderFactory.java",
      "notes": "shouldAttachRoute default true. Warns to set spi-sticky-session-encoder--infinispan--should-attach-route=false."
    },
    {
      "id": "cookie-type-auth-session",
      "title": "CookieType.AUTH_SESSION_ID",
      "kind": "runtime",
      "path": "server-spi-private/src/main/java/org/keycloak/cookie/CookieType.java"
    },
    {
      "id": "hotspot-initiating-idp",
      "title": "initiating_idp logout param",
      "kind": "hotspot",
      "path": "services/src/main/java/org/keycloak/protocol/oidc/endpoints/LogoutEndpoint.java",
      "notes": "Ignored unless allow-initiating-idp-logout-param is enabled. Deprecated.",
      "kickoff": "Read MAP.md hotspot-initiating-idp and repo-map/blast-radius.html article D first.\n\nGoal: remaining uses of the initiating_idp query parameter on OIDC RP-initiated logout, and the deprecated allow-initiating-idp-logout-param option. Stay inside listed paths plus direct callers. Never invent files. Do not compile the whole project."
    },
    {
      "id": "oidc-login-protocol-factory",
      "title": "OIDCLoginProtocolFactory",
      "kind": "runtime",
      "path": "services/src/main/java/org/keycloak/protocol/oidc/OIDCLoginProtocolFactory.java",
      "notes": "CONFIG_ALLOW_INITIATING_IDP_LOGOUT_PARAM."
    }
  ],
  "edges": [
    {
      "from": "runtime-resolver",
      "to": "browser-flow",
      "label": "resolveBrowserFlow"
    },
    {
      "from": "runtime-processor",
      "to": "runtime-default-flow",
      "label": "basic-flow"
    },
    {
      "from": "runtime-default-flow",
      "to": "browser-flow",
      "label": "processFlow"
    },
    {
      "from": "runtime-default-flow",
      "to": "spi-authenticator-factory",
      "label": "lookup factory"
    },
    {
      "from": "spi-authenticator-factory",
      "to": "spi-authenticator",
      "label": "creates"
    },
    {
      "from": "browser-flow",
      "to": "exec-cookie",
      "label": "ALTERNATIVE p10"
    },
    {
      "from": "browser-flow",
      "to": "exec-spnego",
      "label": "DISABLED p20"
    },
    {
      "from": "browser-flow",
      "to": "exec-idp-redirector",
      "label": "ALTERNATIVE p25"
    },
    {
      "from": "browser-flow",
      "to": "flow-organization",
      "label": "ALTERNATIVE p26"
    },
    {
      "from": "browser-flow",
      "to": "flow-forms",
      "label": "ALTERNATIVE p30"
    },
    {
      "from": "flow-organization",
      "to": "flow-conditional-org",
      "label": "CONDITIONAL p10"
    },
    {
      "from": "flow-conditional-org",
      "to": "exec-cond-user-org",
      "label": "REQUIRED p10"
    },
    {
      "from": "flow-conditional-org",
      "to": "exec-organization",
      "label": "ALTERNATIVE p20"
    },
    {
      "from": "flow-forms",
      "to": "exec-username-password",
      "label": "REQUIRED p10"
    },
    {
      "from": "flow-forms",
      "to": "flow-conditional-2fa",
      "label": "CONDITIONAL p20"
    },
    {
      "from": "flow-conditional-2fa",
      "to": "exec-cond-user-2fa",
      "label": "REQUIRED p10"
    },
    {
      "from": "flow-conditional-2fa",
      "to": "exec-cond-credential",
      "label": "REQUIRED p20"
    },
    {
      "from": "flow-conditional-2fa",
      "to": "exec-otp",
      "label": "ALTERNATIVE p30"
    },
    {
      "from": "flow-conditional-2fa",
      "to": "exec-webauthn",
      "label": "DISABLED p40"
    },
    {
      "from": "flow-conditional-2fa",
      "to": "exec-recovery",
      "label": "DISABLED p50"
    },
    {
      "from": "exec-cookie",
      "to": "spi-authenticator",
      "label": "implements"
    },
    {
      "from": "exec-username-password",
      "to": "spi-authenticator",
      "label": "implements"
    },
    {
      "from": "exec-idp-redirector",
      "to": "spi-identity-provider",
      "label": "redirects to"
    },
    {
      "from": "route-authentication",
      "to": "ts-admin-client",
      "label": "authenticationManagement"
    },
    {
      "from": "route-idp",
      "to": "ts-admin-client",
      "label": "identityProviders"
    },
    {
      "from": "route-orgs",
      "to": "ts-admin-client",
      "label": "organizations.find"
    },
    {
      "from": "hotspot-brokering",
      "to": "spi-identity-provider",
      "label": "retrieveToken"
    },
    {
      "from": "route-idp",
      "to": "hotspot-brokering",
      "label": "configures storeToken"
    },
    {
      "from": "route-orgs",
      "to": "hotspot-orgs-getall",
      "label": "uses list not getAll"
    },
    {
      "from": "hotspot-auth-session-route",
      "to": "sticky-encoder",
      "label": "encodeSessionId"
    },
    {
      "from": "hotspot-auth-session-route",
      "to": "cookie-type-auth-session",
      "label": "sets cookie"
    },
    {
      "from": "sticky-encoder",
      "to": "sticky-encoder-infinispan",
      "label": "infinispan impl"
    },
    {
      "from": "hotspot-initiating-idp",
      "to": "oidc-login-protocol-factory",
      "label": "option"
    },
    {
      "from": "hotspot-initiating-idp",
      "to": "spi-identity-provider",
      "label": "upstream logout"
    }
  ]
};
