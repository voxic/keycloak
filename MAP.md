# MAP
format: keycloak-demo-map/v1
generated: 2026-08-25
base_ref: 783ca364d3
site: demo-map/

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
  ktlo_notes: BROWSER_FLOW alias. browserFlow() builds the graph. addFlows() creates it when a realm has no flows. Top-level children are ALTERNATIVE.

- id: auth-cookie
  title: Cookie authenticator
  paths:
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/CookieAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/CookieAuthenticatorFactory.java
  touches:
    - browser-flow
  ktlo_notes: Provider id auth-cookie. ALTERNATIVE priority 10.

- id: auth-spnego
  title: SPNEGO authenticator
  paths:
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/SpnegoAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/SpnegoAuthenticatorFactory.java
  touches:
    - browser-flow
  ktlo_notes: Provider id auth-spnego. DISABLED by default. Kerberos migration can promote to ALTERNATIVE.

- id: identity-provider-redirector
  title: Identity provider redirector
  paths:
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/IdentityProviderAuthenticator.java
    - services/src/main/java/org/keycloak/authentication/authenticators/browser/IdentityProviderAuthenticatorFactory.java
  touches:
    - browser-flow
    - spi-identity-provider
  ktlo_notes: Provider id identity-provider-redirector. ALTERNATIVE priority 25 via addIdentityProviderAuthenticator().

- id: organization-browser-step
  title: Organization identity-first subflow
  paths:
    - server-spi-private/src/main/java/org/keycloak/models/utils/DefaultAuthenticationFlows.java
    - services/src/main/java/org/keycloak/organization/authentication/authenticators/browser/OrganizationAuthenticator.java
    - services/src/main/java/org/keycloak/organization/authentication/authenticators/browser/OrganizationAuthenticatorFactory.java
    - services/src/main/java/org/keycloak/authentication/authenticators/conditional/ConditionalUserConfiguredAuthenticator.java
  touches:
    - browser-flow
  ktlo_notes: Feature.ORGANIZATION. Skipped on master realm. Nested Conditional Organization then organization authenticator.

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
  ktlo_notes: LOGIN_FORMS_FLOW. Username-password REQUIRED. Conditional 2FA adds OTP ALTERNATIVE plus feature-gated passkeys/WebAuthn/recovery.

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
  ktlo_notes: resolveBrowserFlow then AuthenticationProcessor.createFlowExecution maps basic-flow to DefaultAuthenticationFlow.processFlow().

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
  ktlo_notes: No AuthenticationSpi class. SPI name authenticator. 43 factories in services META-INF.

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
  ktlo_notes: SPI name required-action. Many classes implement both provider and factory. IDs from UserModel.RequiredAction or PROVIDER_ID.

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
  ktlo_notes: SPI name identity_provider. Social brokers are SocialProviderSpi and are not expanded here.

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
  ktlo_notes: SPI name form-action. Used by registration form flow, not the browser flow. Sibling FormAuthenticator is out of this table.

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
  ktlo_notes: Paths /:realm/authentication and :tab flows|required-actions|policies. Bindings are BindFlowDialog, not a route.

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
  ktlo_notes: List, typed add routes, detail tabs settings|mappers|permissions|events, mapper create/edit.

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
  ktlo_notes: find({first,max}) and listMembers({orgId,first,max}). No getAll() in TS client or admin-ui.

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
  ktlo_notes: V1 GET + broker read-token still default. V2 POST needs identity-brokering-api:v2, confidential client, external.token.enabled and allowed IDP list. Java/TS admin clients do not call this runtime endpoint.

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
  ktlo_notes: Java admin client getAll() deprecated in 26.1. Server was already paginated search(). TS/admin-ui already use find/listMembers with first/max. 26.7 member list is brief by default.

## Peeked

- id: peeked-profile
  title: Profile feature flags imported by in-scope server classes
  paths:
    - common/src/main/java/org/keycloak/common/Profile.java
  touches:
    - hotspot-brokering
    - organization-browser-step
  ktlo_notes: Outside the named trees but imported by DefaultAuthenticationFlows and IdentityBrokerService. IDENTITY_BROKERING_API_V1/V2, ORGANIZATION, PASSKEYS, WEB_AUTHN, RECOVERY_CODES.

- id: peeked-java-admin-client
  title: Java admin client required by blast-radius hotspot B
  paths:
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationsResource.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/OrganizationMembersResource.java
    - integration/admin-client-core/src/main/java/org/keycloak/admin/client/resource/IdentityProviderResource.java
  touches:
    - hotspot-orgs-getall
    - hotspot-brokering
  ktlo_notes: Task required Java admin client layer. Stopped there. Did not enter testsuite, operator, quarkus packaging, adapters, or other docs.
