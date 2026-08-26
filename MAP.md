# MAP
format: keycloak-living-map/v1
generated: 2026-08-26
base_ref: 2b3cc2d0d6
site: repo-map/
repo: voxic/keycloak
default_branch: main

## Slice

- in_scope:
    - server-spi-private authentication and broker provider SPIs
    - services authentication, organization authenticator, IdentityBrokerService, OIDC logout
    - js/apps/admin-ui authentication, identity-providers, organizations
    - js/libs/keycloak-admin-client matching resources
    - docs/documentation/upgrading changes for 26.1, 26.7, 26.8
    - docs/documentation/server_development/topics/identity-brokering.adoc (and tokens.adoc)
    - docs/guides/server/reverseproxy.adoc
- out_of_scope:
    - testsuite, tests
    - operator, adapters, quarkus packaging/dist
    - other admin-ui consoles
    - social IdentityProvider factories beyond the IdentityProvider SPI list
- assumption: user invoked /living-repo-map with no named slice; smallest honest slice is authentication + identity brokering + the 26.8 cookie/logout deprecations on main.

## Auth flows

- id: browser-flow
  title: Built-in browser authentication flow
  paths:
    - server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java
    - services/src/main/java/org/keycloak/services/managers/RealmManager.java
  touches:
    - auth-cookie
    - auth-spnego
    - identity-provider-redirector
    - Organization
    - forms
  notes: BROWSER_FLOW alias. browserFlow() builds the graph. addFlows() creates it when a realm has no flows. Top-level children are ALTERNATIVE.
  kickoff: |
    Read MAP.md id browser-flow and repo-map/auth-flows.html. Do not change DefaultAuthenticationFlows unless a cited deprecation requires it. Never invent files.

- id: auth-cookie
  title: Cookie authenticator
  paths:
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/CookieAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/CookieAuthenticatorFactory.java
  touches:
    - browser-flow
  notes: Provider id auth-cookie. ALTERNATIVE priority 10.
  kickoff: |
    Cookie authenticator only. Stay in CookieAuthenticator and its factory. Never invent files.

- id: auth-spnego
  title: SPNEGO authenticator
  paths:
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/SpnegoAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/SpnegoAuthenticatorFactory.java
  touches:
    - browser-flow
  notes: Provider id auth-spnego. DISABLED by default. Kerberos migration can promote to ALTERNATIVE.
  kickoff: |
    SPNEGO authenticator only. Stay in SpnegoAuthenticator and factory. Never invent files.

- id: identity-provider-redirector
  title: Identity provider redirector
  paths:
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/IdentityProviderAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/IdentityProviderAuthenticatorFactory.java
  touches:
    - browser-flow
    - spi-identity-provider
  notes: Provider id identity-provider-redirector. ALTERNATIVE priority 25 via addIdentityProviderAuthenticator().
  kickoff: |
    Identity provider redirector only. Stay in IdentityProviderAuthenticator*. Never invent files.

- id: organization-browser-step
  title: Organization identity-first subflow
  paths:
    - server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java
    - services/src/main/java/org/keycloak/organization/authentication/authenticators/browser/OrganizationAuthenticator.java
    - services/src/main/java/org/keycloak/organization/authentication/authenticators/browser/OrganizationAuthenticatorFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticator.java
  touches:
    - browser-flow
  notes: Feature.ORGANIZATION. Skipped on master realm. Nested Conditional Organization then organization authenticator.
  kickoff: |
    Organization browser subflow. Stay in DefaultAuthenticationFlows.addOrganizationBrowserFlowStep and OrganizationAuthenticator*. Never invent files.

- id: forms-subflow
  title: forms username-password and conditional 2FA
  paths:
    - server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/UsernamePasswordForm.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/UsernamePasswordFormFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/OTPFormAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/OTPFormAuthenticatorFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/WebAuthnAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/WebAuthnAuthenticatorFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/RecoveryAuthnCodesFormAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/RecoveryAuthnCodesFormAuthenticatorFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticatorFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalCredentialAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalCredentialAuthenticatorFactory.java
  touches:
    - browser-flow
  notes: LOGIN_FORMS_FLOW. Username-password REQUIRED. Conditional 2FA adds OTP ALTERNATIVE plus feature-gated passkeys/WebAuthn/recovery.
  kickoff: |
    forms subflow and conditional 2FA executions listed in MAP.md. Never invent files.

- id: flow-runtime
  title: Browser flow resolution and execution
  paths:
    - server-spi-private/src/main/java/org/keycloak/models/utils/AuthenticationFlowResolver.java
    - services/src/main/java/org/keycloak/authentication/AuthenticationProcessor.java
    - services/src/main/java/org/keycloak/authentication/DefaultAuthenticationFlow.java
    - server-spi-private/src/main/java/org/keycloak/authentication/AuthenticationFlow.java
  touches:
    - browser-flow
    - spi-authenticator
  notes: resolveBrowserFlow then AuthenticationProcessor.createFlowExecution maps basic-flow to DefaultAuthenticationFlow.processFlow().
  kickoff: |
    Flow resolution only: AuthenticationFlowResolver, AuthenticationProcessor, DefaultAuthenticationFlow. Never invent files.

## SPIs

- id: spi-authenticator
  title: Authenticator SPI
  paths:
    - server-spi-private/src/main/java/org/keycloak/authentication/Authenticator.java
    - server-spi-private/src/main/java/org/keycloak/authentication/AuthenticatorFactory.java
    - server-spi-private/src/main/java/org/keycloak/authentication/AuthenticatorSpi.java
    - server-spi-private/src/main/resources/META-INF/services/org.keycloak.provider.Spi
    - services/src/main/resources/META-INF/services/org.keycloak.authentication.AuthenticatorFactory
  touches:
    - browser-flow
    - flow-runtime
  notes: No AuthenticationSpi class. SPI name authenticator. 43 factories in services META-INF.
  kickoff: |
    Authenticator SPI inventory. Do not add a new SPI. Never invent files.

- id: spi-required-action
  title: Required Action SPI
  paths:
    - server-spi-private/src/main/java/org/keycloak/authentication/RequiredActionProvider.java
    - server-spi-private/src/main/java/org/keycloak/authentication/RequiredActionFactory.java
    - server-spi-private/src/main/java/org/keycloak/authentication/RequiredActionSpi.java
    - services/src/main/resources/META-INF/services/org.keycloak.authentication.RequiredActionFactory
    - services/src/main/java/org/keycloak/authentication/requiredactions/UpdatePassword.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/UpdateProfile.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/UpdateTotp.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/VerifyEmail.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/TermsAndConditions.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/WebAuthnRegisterFactory.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/WebAuthnPasswordlessRegisterFactory.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/UpdateUserLocaleAction.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/DeleteAccount.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/DeleteCredentialAction.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/VerifyUserProfile.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/RecoveryAuthnCodesAction.java
    - services/src/main/java/org/keycloak/authentication/requiredactions/UpdateEmail.java
    - services/src/main/java/org/keycloak/broker/provider/IdpLinkAction.java
  touches:
    - route-authentication
  notes: SPI name required-action. Many classes implement both provider and factory. IDs from UserModel.RequiredAction or PROVIDER_ID.
  kickoff: |
    Required Action SPI inventory. Never invent files.

- id: spi-identity-provider
  title: Identity Provider SPI
  paths:
    - server-spi-private/src/main/java/org/keycloak/broker/provider/IdentityProvider.java
    - server-spi-private/src/main/java/org/keycloak/broker/provider/IdentityProviderFactory.java
    - server-spi-private/src/main/java/org/keycloak/broker/provider/IdentityProviderSpi.java
    - server-spi-private/src/main/java/org/keycloak/broker/provider/AbstractIdentityProvider.java
    - server-spi-private/src/main/java/org/keycloak/broker/provider/UserAuthenticationIdentityProvider.java
    - services/src/main/resources/META-INF/services/org.keycloak.broker.provider.IdentityProviderFactory
    - services/src/main/java/org/keycloak/broker/oidc/OIDCIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/oidc/KeycloakOIDCIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/saml/SAMLIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/oauth/OAuth2IdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/spiffe/SpiffeIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/kubernetes/KubernetesIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/jwtauthorizationgrant/JWTAuthorizationGrantIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/trust/DefaultTrustIdentityProviderFactory.java
    - services/src/main/java/org/keycloak/broker/oid4vp/OID4VPIdentityProviderFactory.java
  touches:
    - identity-provider-redirector
    - hotspot-brokering
    - route-idp
  notes: SPI name identity_provider. Social brokers are SocialProviderSpi and are not expanded here.
  kickoff: |
    Identity Provider SPI inventory. Social SocialProviderSpi is out of scope. Never invent files.

- id: spi-form-action
  title: FormAction SPI
  paths:
    - server-spi-private/src/main/java/org/keycloak/authentication/FormAction.java
    - server-spi-private/src/main/java/org/keycloak/authentication/FormActionFactory.java
    - server-spi-private/src/main/java/org/keycloak/authentication/FormActionSpi.java
    - services/src/main/resources/META-INF/services/org.keycloak.authentication.FormActionFactory
    - services/src/main/java/org/keycloak/authentication/forms/RegistrationUserCreation.java
    - services/src/main/java/org/keycloak/authentication/forms/RegistrationPassword.java
    - services/src/main/java/org/keycloak/authentication/forms/RegistrationRecaptcha.java
    - services/src/main/java/org/keycloak/authentication/forms/RegistrationRecaptchaEnterprise.java
    - services/src/main/java/org/keycloak/authentication/forms/RegistrationTermsAndConditions.java
  touches: []
  notes: SPI name form-action. Used by registration form flow, not the browser flow. Sibling FormAuthenticator is out of this table.
  kickoff: |
    FormAction SPI. Registration form flow, not browser flow. Never invent files.

## Admin-ui routes

- id: route-authentication
  title: Authentication console routes
  paths:
    - js/apps/admin-ui/src/routes.tsx
    - js/apps/admin-ui/src/authentication/routes.ts
    - js/apps/admin-ui/src/authentication/routes/Authentication.tsx
    - js/apps/admin-ui/src/authentication/routes/CreateFlow.tsx
    - js/apps/admin-ui/src/authentication/routes/Flow.tsx
    - js/apps/admin-ui/src/authentication/AuthenticationSection.tsx
    - js/apps/admin-ui/src/authentication/FlowDetails.tsx
    - js/apps/admin-ui/src/authentication/form/CreateFlow.tsx
    - js/apps/admin-ui/src/authentication/RequiredActions.tsx
    - js/apps/admin-ui/src/authentication/BindFlowDialog.tsx
    - js/libs/keycloak-admin-client/src/resources/authenticationManagement.ts
  touches:
    - spi-authenticator
    - spi-required-action
  notes: Paths /:realm/authentication and :tab flows|required-actions|policies. Bindings are BindFlowDialog, not a route.
  kickoff: |
    admin-ui Authentication console routes only. Never invent files.

- id: route-idp
  title: Identity provider console routes
  paths:
    - js/apps/admin-ui/src/identity-providers/routes.ts
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviders.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProvider.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderCreate.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderOidc.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderKeycloakOidc.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderSaml.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderOAuth2.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderJWTAuthorizationGrant.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderKubernetes.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderDefaultTrust.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderOid4Vp.tsx
    - js/apps/admin-ui/src/identity-providers/routes/IdentityProviderSpiffe.tsx
    - js/apps/admin-ui/src/identity-providers/routes/EditMapper.tsx
    - js/apps/admin-ui/src/identity-providers/routes/AddMapper.tsx
    - js/apps/admin-ui/src/identity-providers/IdentityProvidersSection.tsx
    - js/apps/admin-ui/src/identity-providers/add/DetailSettings.tsx
    - js/apps/admin-ui/src/identity-providers/add/AdvancedSettings.tsx
    - js/libs/keycloak-admin-client/src/resources/identityProviders.ts
  touches:
    - spi-identity-provider
    - hotspot-brokering
  notes: List, typed add routes, detail tabs settings|mappers|permissions|events, mapper create/edit.
  kickoff: |
    admin-ui Identity provider console routes only. Never invent files.

- id: route-orgs
  title: Organizations console routes
  paths:
    - js/apps/admin-ui/src/organizations/routes.ts
    - js/apps/admin-ui/src/organizations/routes/Organizations.tsx
    - js/apps/admin-ui/src/organizations/routes/AddOrganization.tsx
    - js/apps/admin-ui/src/organizations/routes/EditOrganization.tsx
    - js/apps/admin-ui/src/organizations/OrganizationsSection.tsx
    - js/apps/admin-ui/src/organizations/NewOrganization.tsx
    - js/apps/admin-ui/src/organizations/DetailOrganization.tsx
    - js/apps/admin-ui/src/organizations/Members.tsx
    - js/libs/keycloak-admin-client/src/resources/organizations.ts
    - js/libs/keycloak-admin-client/src/client.ts
  touches:
    - hotspot-orgs-getall
  notes: find({first,max}) and listMembers({orgId,first,max}). No getAll() in TS client or admin-ui.
  kickoff: |
    admin-ui Organizations console routes only. Never invent files.

## Blast radius

- id: hotspot-brokering
  title: Identity Brokering API V1 deprecated vs V2 POST
  paths:
    - services/src/main/java/org/keycloak/services/resources/IdentityBrokerService.java
    - services/src/main/java/org/keycloak/services/resources/RealmsResource.java
    - server-spi-private/src/main/java/org/keycloak/models/Constants.java
    - server-spi-private/src/main/java/org/keycloak/protocol/oidc/OIDCConfigAttributes.java
    - services/src/main/java/org/keycloak/protocol/oidc/OIDCAdvancedConfigWrapper.java
    - server-spi/src/main/java/org/keycloak/models/IdentityProviderModel.java
    - server-spi-private/src/main/java/org/keycloak/broker/provider/UserAuthenticationIdentityProvider.java
    - common/src/main/java/org/keycloak/common/Profile.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/IdentityProviderResource.java
    - js/libs/keycloak-admin-client/src/resources/identityProviders.ts
    - js/apps/admin-ui/src/utils/useIsFeatureEnabled.ts
    - js/apps/admin-ui/src/identity-providers/add/AdvancedSettings.tsx
    - js/apps/admin-ui/src/clients/add/CapabilityConfig.tsx
    - docs/documentation/upgrading/topics/changes/changes-26_7_0.adoc
    - docs/documentation/server_development/topics/identity-brokering.adoc
    - docs/documentation/server_development/topics/identity-brokering/tokens.adoc
  touches:
    - spi-identity-provider
    - route-idp
  notes: V1 GET + broker read-token still default. V2 POST needs identity-brokering-api:v2, confidential client, external.token.enabled and allowed IDP list. Java/TS admin clients do not call this runtime endpoint.
  kickoff: |
    Read MAP.md hotspot-brokering, repo-map/blast-radius.html article A, and repo-map/graph.json. Stay inside the blast radius those files describe.
    
    Goal: migrate remaining V1 Identity Brokering token retrieval (GET /realms/{realm}/broker/{alias}/token + broker read-token) toward V2 POST (identity-brokering-api:v2, confidential client, external.token.enabled). Do not invent files. If you must touch something outside MAP.md, add it to MAP.md in the same PR with one line why.
    
    Do not compile the whole project. Do not run the full testsuite.

- id: hotspot-orgs-getall
  title: Organizations getAll deprecated replaced by list first max
  paths:
    - services/src/main/java/org/keycloak/organization/admin/resource/OrganizationsResource.java
    - services/src/main/java/org/keycloak/organization/admin/resource/OrganizationResource.java
    - services/src/main/java/org/keycloak/organization/admin/resource/OrganizationMemberResource.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationsResource.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationMembersResource.java
    - js/libs/keycloak-admin-client/src/resources/organizations.ts
    - js/apps/admin-ui/src/organizations/OrganizationsSection.tsx
    - js/apps/admin-ui/src/organizations/Members.tsx
    - docs/documentation/upgrading/topics/changes/changes-26_1_0.adoc
    - docs/documentation/upgrading/topics/changes/changes-26_7_0.adoc
  touches:
    - route-orgs
  notes: Java admin client getAll() deprecated in 26.1. Server was already paginated search(). TS/admin-ui already use find/listMembers with first/max. 26.7 member list is brief by default.
  kickoff: |
    Read MAP.md hotspot-orgs-getall and repo-map/blast-radius.html article B.

    Goal: remaining Java admin-client getAll() callers for Organizations / OrganizationMembers. Replacement is list(first, max). TS admin-ui already paginates. Do not invent files. Do not compile the whole project.

- id: hotspot-auth-session-route
  title: AUTH_SESSION_ID cookie route suffix deprecated
  paths:
    - server-spi-private/src/main/java/org/keycloak/cookie/CookieType.java
    - services/src/main/java/org/keycloak/services/managers/AuthenticationSessionManager.java
    - server-spi-private/src/main/java/org/keycloak/sessions/StickySessionEncoderProvider.java
    - server-spi-private/src/main/java/org/keycloak/sessions/StickySessionEncoderProviderFactory.java
    - server-spi-private/src/main/java/org/keycloak/sessions/StickySessionEncoderSpi.java
    - model/infinispan/src/main/java/org/keycloak/models/sessions/infinispan/InfinispanStickySessionEncoderProviderFactory.java
    - model/infinispan/src/main/java/org/keycloak/models/sessions/infinispan/remote/RemoteStickySessionEncoderProviderFactory.java
    - docs/documentation/upgrading/topics/changes/changes-26_8_0.adoc
    - docs/guides/server/reverseproxy.adoc
  touches:
    - auth-cookie
  notes: 26.8 deprecates appending the node route to AUTH_SESSION_ID. still default true. SPI options spi-sticky-session-encoder--infinispan--should-attach-route and --remote-- equivalent. AuthenticationSessionManager.setAuthSessionCookie encodes then sets CookieType.AUTH_SESSION_ID.
  kickoff: |
    Read MAP.md hotspot-auth-session-route, repo-map/blast-radius.html article C, and repo-map/graph.json first. Treat those as the architecture.

    Goal: remaining callers and docs that still require the AUTH_SESSION_ID route suffix for sticky sessions. Default is still attach-route=true; disable via spi-sticky-session-encoder--infinispan--should-attach-route=false (or remote). Stay inside the blast radius listed. Every file changed should already appear in MAP.md or be a direct caller of a path in it. If you must touch something outside, add it to MAP.md in the same PR with one line why.

    Do not invent files. Do not compile the whole project. Do not run the full testsuite.

- id: hotspot-initiating-idp
  title: initiating_idp logout parameter ignored by default
  paths:
    - services/src/main/java/org/keycloak/protocol/oidc/endpoints/LogoutEndpoint.java
    - services/src/main/java/org/keycloak/protocol/oidc/OIDCLoginProtocolFactory.java
    - services/src/main/java/org/keycloak/services/managers/AuthenticationManager.java
    - docs/documentation/upgrading/topics/changes/changes-26_8_0.adoc
  touches:
    - spi-identity-provider
  notes: RP-initiated logout GET. initiating_idp used to skip upstream IdP logout. Now ignored unless allow-initiating-idp-logout-param is enabled. Option is deprecated. Replacement is OIDC back-channel or front-channel logout.
  kickoff: |
    Read MAP.md hotspot-initiating-idp and repo-map/blast-radius.html article D first.

    Goal: remaining uses of the initiating_idp query parameter on OIDC RP-initiated logout, and the deprecated allow-initiating-idp-logout-param option. Stay inside listed paths plus direct callers. Never invent files. Do not compile the whole project.

## Peeked

- id: peeked-infinispan-sticky
  title: Infinispan sticky-session encoder required by AUTH_SESSION_ID hotspot
  paths:
    - model/infinispan/src/main/java/org/keycloak/models/sessions/infinispan/InfinispanStickySessionEncoderProviderFactory.java
    - model/infinispan/src/main/java/org/keycloak/models/sessions/infinispan/remote/RemoteStickySessionEncoderProviderFactory.java
  touches:
    - hotspot-auth-session-route
  notes: Peeked outside the named authentication trees because AuthenticationSessionManager requires StickySessionEncoderProvider implementations. Stopped at these two factories. Did not enter other model/infinispan caches or quarkus packaging.
  kickoff: |
    Peeked only. Do not expand into the rest of model/infinispan unless MAP.md is updated first.

- id: peeked-profile
  title: Profile feature flags imported by in-scope server classes
  paths:
    - common/src/main/java/org/keycloak/common/Profile.java
  touches:
    - hotspot-brokering
    - organization-browser-step
  notes: Outside the named trees but imported by DefaultAuthenticationFlows and IdentityBrokerService. IDENTITY_BROKERING_API_V1/V2, ORGANIZATION, PASSKEYS, WEB_AUTHN, RECOVERY_CODES.
  kickoff: |
    Profile.java was peeked because in-scope server classes import feature flags. Do not expand into other common/ packages.

- id: peeked-java-admin-client
  title: Java admin client required by blast-radius hotspot B
  paths:
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationsResource.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationMembersResource.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/IdentityProviderResource.java
  touches:
    - hotspot-orgs-getall
    - hotspot-brokering
  notes: Task required Java admin client layer. Stopped there. Did not enter testsuite, operator, quarkus packaging, adapters, or other docs.
  kickoff: |
    Java admin client was peeked for blast-radius hotspot B and brokering. Stop at these resource interfaces.
