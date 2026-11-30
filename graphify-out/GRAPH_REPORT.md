# Graph Report - bizone  (2026-11-30)

## Corpus Check
- 880 files · ~792,048 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 8400 nodes · 25824 edges · 215 communities (195 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 532 edges (avg confidence: 0.85)
- Token cost: 1,950,889 input · 0 output

## Community Hubs (Navigation)
- BizOne Server Core & Tenant
- BizOne UI Shared Helpers
- BizOne Notifications & Campaigns
- POS Invoices & Payments
- tRPC Client & Inventory UI
- Project Plan Overview
- Handover Documentation
- User & Admin Guides
- Mobile PWA App
- Project Progress & Reviews
- BizOne Page Layouts
- Website Orders & Store API
- Staff Privileges & RBAC
- POS Frontend
- Redis & Tenant Services
- BizOne UI Kit
- Attendance & Commissions
- Inventory Service
- Payment Hub Workers & Queues
- Reconciliation Service
- Requirements Specifications
- Webhook Config & Audit Logger
- Accounting UI & Formatting
- Webhook Delivery
- Connector Manager
- Uptime Monitor & Sentry
- BizOne Sales Reports
- Payment Hub Dashboard
- Payment Hub Sessions & Pages
- Dispute UI
- BizOne Extension Tasks
- Crypto, Seeds & Load Test
- BizOne Auth Shell
- ZaloPay Connector
- MoMo Connector
- Partner Config Service
- Partner Config UI
- VietQR Generator
- Connector Interface
- Refund Service
- Route Engine
- Product Service
- Transaction & Refund Routes
- Payment Hub Proxy & Security
- Payment Hub Task Results
- Report API Routes
- BizOne Core MVP Tasks
- Stock-Take & Transfer UI
- Payment Results & IPN
- Dispute Service
- Payment Hub Report Logic
- Connector Plugin Tests & Tools
- Payment Hub Notifications
- Payment Hub Report UI
- Marketplace Order & Product Sync
- Marketplace Connectors
- Payment Hub OIDC Client
- Transaction Archive & Scale
- Marketing UI
- Webhook UI
- Ledger Service
- Object Storage
- BizOne Docker Compose
- Accounting Reports
- Payment Hub Dependencies
- BizOne OIDC Client
- Transaction Detail & Refund UI
- Audit Service
- Dispute Routes
- Health Checks & Heartbeat
- BizOne Dependencies
- Storefront Dependencies
- Transaction State Machine
- Payment Hub User Requirements
- OAuth2 & Keycloak Spec
- Connector & Webhook Tasks
- Plugin Sandbox & Migration Tests
- Promotion Service
- Payment Page & Routing
- Audit Log UI
- Merchant API Auth
- Token Authentication
- Accounting API
- Notification Center & Navigation
- Staff & Shift UI
- Customer CRM Service
- Product List UI
- Branch Service
- Dashboard & Cache
- Coupon Service
- Realtime WebSocket Server
- Reports, Recon & Dispute Tasks
- Order Service
- Cash Funds
- Marketplace Listing & Signing
- Pricing & Cart
- BizOne User Requirements
- Reconciliation UI
- Report Service Queries
- Payment Hub API Design
- Supplier Service
- Marketing Validators & Routers
- Keycloak Compose
- Purchase Orders
- Report Export
- Storefront Checkout & Session
- Marketplace OAuth Channels
- Payment Hub README
- Payment Hub Compose Services
- VNPay Connector
- Storefront Security
- Idempotency & Benchmarks
- Storefront Actions
- Lazada & Shopee Signing
- Connector UI
- Statement Parsing
- Root Layouts
- SSRF-Safe HTTP
- Omni Router
- Storefront Pages
- BizOne API Design
- Dev Dependencies
- Penetration Test Script
- Graceful Degradation
- Transactions UI
- Keycloak Login Themes
- Phase 8 Deployment
- Payment Hub Dev Dependencies
- BizOne shadcn Config
- Keycloak Admin Client
- Connector Admin Routes
- Payment Hub shadcn Config
- Payment Hub Scripts
- Backup & Restore Scripts
- Storefront Store Resolution
- Storefront API Client
- Wallet Redirects
- Dispute Mail
- Plugin Sandbox Process
- Product Form
- Promotion Rules
- Supplier API
- Storefront UI Components
- Marketplace Registry
- Supplier Calculations
- BizOne TypeScript Config
- Demo Plugin Responses
- Payment Hub TypeScript Config
- Storefront TypeScript Config
- POS Sync Client
- Receipt Printer
- BizOne Scripts
- Architecture Design Skill
- ESC/POS Encoding
- BizOne README & Setup
- Shared Frontend Dependencies
- Demo Plugin Manifest
- Owner Persona & Reports
- Held Carts & Pre-orders
- Payment Hub Compose Environment
- Performance Measurement
- Payment Hub Compose Cache
- BizOne Audit Log UI
- Printer Settings
- BizOne Dashboard UI
- Service Worker
- Compose Health Checks
- Compose Uptime Monitor
- Icons & Offline Screen
- CI Workflow
- CI Steps
- Marketplace Webhooks
- Compose Backup Service
- Compose Database
- Demo Plugin Code
- Demo Plugin Config
- UI Buttons
- ESLint Configs
- Storefront Scripts
- CI Job Matrix
- CI Database Service
- check & run
- mariadb & db.ts
- payment-hub/app/layout.tsx & AuthProvider()
- path & required
- worker & deploy
- env & env
- pos/vietqr.ts & vietQrPayload()
- app & container_name
- volumes & backups
- refund & capabilities
- merchantCode & label
- Disaster recovery and monito & Daily backup process (ops im
- backup-verify.sh & backup-verify.sh script
- UsbDevice & .claimInterface()
- backup.sh & backup.sh script
- Frontend Design Principles & Frontend Design Skill
- migrations & name
- BtCharacteristic & .writeValue()
- UsbApi & .getDevices()
- backup-cron.sh & run()
- CQRS Pattern & Event Sourcing Pattern
- restore.sh & restore.sh script
- AI-Native System Architectur
- Platform Engineering and IDP
- Polyglot Persistence
- Hexagonal Architecture (Port
- CAP Theorem
- Circuit Breaker Pattern

## God Nodes (most connected - your core abstractions)
1. `getPrisma()` - 446 edges
2. `apiContext()` - 270 edges
3. `errorMessage()` - 251 edges
4. `getPrisma()` - 205 edges
5. `bizoneError()` - 198 edges
6. `fmtMoney()` - 142 edges
7. `useApiAuth()` - 119 edges
8. `ErrorBox()` - 119 edges
9. `useToast()` - 109 edges
10. `AppLayout()` - 98 edges

## Surprising Connections (you probably didn't know these)
- `BizOne brand mark (white B, green dot on blue)` --conceptually_related_to--> `Login CSS design tokens (bizone.css)`  [INFERRED]
  source/bizone/public/icons/icon.svg → keycloak/themes/README.md
- `bizone-mark.png (BizOne login logo)` --implements--> `BizOne brand mark (white B, green dot on blue)`  [INFERRED]
  keycloak/themes/bizone/login/resources/img/bizone-mark.png → source/bizone/public/icons/icon.svg
- `P3.5 Partner Config UI` --references--> `Payment Hub Dashboard Mockup`  [EXTRACTED]
  PLAN.md → mockups-paymenthub/payment-hub-mockup.html
- `P4.1 Staff Module — API & UI` --references--> `Staff & Settings Screen Mockup`  [EXTRACTED]
  PLAN.md → mockups-bizone/08-staff-settings.html
- `P2.2 — Product Module UI` --references--> `Products Screen Mockup`  [EXTRACTED]
  PROGRESS.md → mockups-bizone/03-products.html

## Import Cycles
- 2-file cycle: `source/bizone/server/services/cashSession.service.ts -> source/bizone/server/services/payhubPayment.service.ts -> source/bizone/server/services/cashSession.service.ts`

## Hyperedges (group relationships)
- **Distributed Data Consistency Patterns Cluster** — _agents_skills_software_architecture_design_references_data_architecture_patterns_md_cqrs, _agents_skills_software_architecture_design_references_data_architecture_patterns_md_event_sourcing, _agents_skills_software_architecture_design_assets_patterns_event_driven_template_md_saga_pattern [INFERRED 0.85]
- **Luồng xác nhận thanh toán: định tuyến → connector → khớp IPN → outbox webhook → POS/website** — claude_route_engine, claude_psp_connectors, claude_psp_matching, claude_webhook_outbox, claude_payhub_intent, claude_website_order [INFERRED 0.85]
- **Chuỗi triển khai staging (điều kiện của P8.13)** — plan_p8_1, plan_p8_2, plan_p8_3, plan_p8_5, plan_p8_6, plan_p8_7, plan_p8_8, plan_p8_9, plan_p8_10, plan_p8_13 [EXTRACTED 1.00]
- **Bán đa kênh dùng chung tồn kho và hoá đơn BizOne** — claude_website_order, claude_marketplace_order, claude_stock_sync, claude_marketplace_connector, claude_tiktok_meta, claude_store_api [INFERRED 0.85]
- **Luồng bán hàng POS 2 màn hình** — progress_pos_cash_session, progress_pos_websocket, progress_barcode_scan_usb, progress_pricing_discount_order, progress_pos_payment_methods, progress_pos_invoice_transaction, progress_pos_idempotency_key, progress_customer_display, progress_thermal_receipt_print [INFERRED 0.95]
- **Luồng thanh toán Payment Hub: tạo GD → PSP → IPN → webhook BizOne** — progress_hmac_merchant_api_auth, progress_initiate_payment, progress_payment_connector_interface, progress_vnpay_ipn_endpoint, progress_apply_payment_result, progress_transaction_state_machine, progress_webhook_transactional_outbox, progress_webhook_retry_backoff, progress_bizone_payhub_webhook_receiver [INFERRED 0.95]
- **Vấn đề triển khai còn mở gán vào Giai đoạn 8** — progress_issue_12_13_bizone_processes, progress_issue_20_tenant_onboarding, progress_issue_166_192_plugin_sandbox_escape, progress_issue_172_append_only_trigger, progress_issue_178_uptime_ha, progress_issue_179_rpo_24h, progress_issue_203_migrate_empty_db, progress_issue_204_next_public_localhost, progress_phase_8_trien_khai [EXTRACTED 1.00]
- **Conditional, idempotent payment/refund outcome resolution** — progress_qa_1_conditional_status_update, progress_p5_1_momo_ipn, progress_p5_2_zalopay_callback, progress_p5_1_sync_payment_status, progress_p5_2_wallet_redirect, progress_p5_1_inconclusive_result [EXTRACTED 1.00]
- **Branch isolation enforcement across BizOne** — progress_p4_6_branch_scope, progress_qa_3_session_access, progress_qa_3_branch_assertions, progress_qa_3_staff_branch_scope, progress_p4_7_notification_center [INFERRED 0.95]
- **POS cash lifecycle from sale to fund ledger** — progress_p4_5_shift_summary, progress_p4_5_preorder_deposit, progress_p4_5_exchange, progress_p4_8_shift_deposit, progress_p4_8_cash_fund_movement [INFERRED 0.85]
- **Marketplace connectors implementing one contract** — progress_p6_2_shopee_connector, progress_p6_2_lazada_connector, progress_p6_3_tiktok_shop_connector, progress_p6_3_facebook_catalog_connector, progress_p6_2_marketplace_connector_contract [EXTRACTED 1.00]
- **Refund money-safety chain** — progress_qa_4_fix_refund_reserved_error, progress_p7_5_graceful_degradation, progress_qa_6_issue_183, progress_qa_6_fix_db_refund_idempotency [INFERRED 0.85]
- **Connector plugin trust pipeline** — progress_p7_1_signed_plugin_package, progress_p7_1_hot_plug_loader, progress_p7_1_plugin_sandbox, progress_p7_1_plugin_output_validation [INFERRED 0.95]
- **One-time secrets and rotation across BizOne and Payment Hub** — documents_handover_admin_guide_store_key, documents_handover_admin_guide_payment_hub_webhook_administration, documents_handover_admin_guide_merchant_and_api_key_provisioning, documents_handover_admin_guide_partner_secret_rotation, documents_handover_admin_guide_admin_safety_principles [INFERRED 0.85]
- **POS session cash to fund to reconciliation flow** — documents_handover_user_guide_pos_cash_session_opening, documents_handover_user_guide_pos_payment_methods, documents_handover_user_guide_pos_session_closing_and_cash_variance, documents_handover_user_guide_pos_session_cash_deposit_to_fund, documents_handover_user_guide_bizone_payment_reconciliation [EXTRACTED 1.00]
- **VietQR manual confirmation gap** — documents_handover_admin_guide_vietqr_without_automatic_confirmation, documents_handover_user_guide_payment_hub_payment_at_pos, documents_handover_user_guide_hosted_payment_page, documents_handover_admin_guide_payment_hub_reconciliation, documents_handover_admin_guide_bank_statement_file_format [INFERRED 0.95]
- **Reliable webhook delivery** — documents_handover_system_architecture_payment_transaction_state_machine, documents_handover_system_architecture_webhook_transactional_outbox, documents_handover_system_architecture_payment_hub_worker, documents_handover_merchant_integration_guide_webhook_events_and_signature_verification [EXTRACTED 1.00]
- **Connector plugin trust chain** — documents_handover_connector_plugin_guide_plugin_manifest_json, documents_handover_connector_plugin_guide_ed25519_package_signature, documents_handover_connector_plugin_guide_connector_trusted_keys, documents_handover_connector_plugin_guide_plugin_sandbox_process, documents_handover_connector_plugin_guide_plugin_hot_plug_lifecycle [EXTRACTED 1.00]
- **Backup and recovery cycle** — documents_handover_dr_runbook_paymenthub_backup_sh_backup_set, documents_handover_dr_runbook_paymenthub_backup_encryption_and_off_site_copy, documents_handover_dr_runbook_paymenthub_backup_runs_table, documents_handover_dr_runbook_paymenthub_automatic_restore_test_backup_verify_sh, documents_handover_dr_runbook_paymenthub_restore_sh_recovery_procedure, documents_handover_dr_runbook_paymenthub_post_restore_reconciliation, documents_handover_dr_runbook_paymenthub_quarterly_recovery_drill [EXTRACTED 1.00]
- **Connector Plugin Framework** — documents_technical_srs_paymenthub_core_dto_and_mapping_layer, documents_technical_srs_paymenthub_connector_registry_and_manager, documents_technical_srs_paymenthub_connector_health_monitor_metrics_and_alerts, documents_technical_srs_paymenthub_route_engine, documents_technical_srs_paymenthub_hot_plug_connector_lifecycle_and_versioning, documents_technical_srs_paymenthub_connector_isolation_levels, documents_technical_srs_paymenthub_circuit_breaker, documents_technical_srs_paymenthub_connector_security_contract_and_vault_secret_management, documents_technical_srs_paymenthub_seven_step_psp_onboarding_process [INFERRED 0.85]
- **Payment Creation to Webhook Flow** — documents_technical_srs_paymenthub_merchant_payment_api_with_api_key_and_hmac_create_lookup_refund_qr, documents_technical_srs_paymenthub_idempotency_key, documents_technical_srs_paymenthub_route_engine, documents_technical_srs_paymenthub_qr_generation_srs_ph_txn_02, documents_technical_srs_paymenthub_ipn_processing_srs_ph_txn_03, documents_technical_srs_paymenthub_transaction_state_machine_srs_ph_txn_05, documents_technical_srs_paymenthub_webhook_events_to_bizone, documents_technical_srs_paymenthub_webhook_retry_with_exponential_backoff [INFERRED 0.85]
- **Tenant-aware Token Validation** — documents_technical_oauth2_keycloak_spec_client_bizone_frontend_public_pkce_s256, documents_technical_oauth2_keycloak_spec_custom_jwt_claims_tenant_id_and_branch_ids, documents_technical_oauth2_keycloak_spec_single_realm_multi_tenancy_by_user_attribute, documents_technical_oauth2_keycloak_spec_api_token_validation_middleware, documents_technical_oauth2_keycloak_spec_jwks_caching_and_token_introspection [INFERRED 0.85]
- **Payment confirmation from IPN to merchant webhook** — documents_technical_api_design_paymenthub_create_transaction_endpoint, documents_technical_api_design_paymenthub_route_engine, documents_technical_api_design_paymenthub_partner_ipn_callback_endpoints, documents_technical_api_design_paymenthub_pending_payment_status_sync_worker, documents_technical_api_design_paymenthub_transactional_outbox_for_webhooks, documents_technical_api_design_paymenthub_webhook_delivery_contract, documents_technical_api_design_paymenthub_merchant_webhook_verification [INFERRED 0.95]
- **Refund safety against double payment** — documents_technical_api_design_paymenthub_merchant_refund_endpoint, documents_technical_api_design_paymenthub_payment_hub_idempotency_rules, documents_technical_api_design_paymenthub_refund_recheck_with_the_partner, documents_technical_api_design_paymenthub_manual_refund_resolution, documents_technical_api_design_paymenthub_payment_hub_error_codes [INFERRED 0.85]
- **POS sale cycle from shift open to close** — documents_technical_urd_bizone_uc_pos_01_04_create_sales_invoice_quickly, documents_technical_urd_bizone_uc_pos_03_dual_screen_pos, documents_technical_urd_bizone_uc_pos_05_close_shift_and_end_of_shift_reconciliation, documents_technical_urd_bizone_uc_crm_02_loyalty_points_and_membership_tiers [INFERRED 0.95]
- **Payment Hub runtime processes** — source_payment_hub_readme_app_process, source_payment_hub_readme_worker_process, source_payment_hub_readme_realtime_process, source_payment_hub_readme_monitor_process, source_payment_hub_readme_backup_process [EXTRACTED 1.00]
- **BizOne PWA icon set** — source_bizone_public_icons_apple_touch_icon, source_bizone_public_icons_badge_96, source_bizone_public_icons_icon_192, source_bizone_public_icons_icon_512, source_bizone_public_icons_icon_maskable_512, source_bizone_public_icons_icon [INFERRED 0.95]
- **BizOne performance measurement flow** — source_bizone_scripts_perf_readme_isolated_perf_database, source_bizone_scripts_perf_readme_seed_perf_dataset, source_bizone_scripts_perf_readme_production_build_on_perf_tenant, source_bizone_scripts_perf_readme_bench_token_login, source_bizone_scripts_perf_readme_bench_script, source_bizone_scripts_perf_readme_perf_cleanup [EXTRACTED 1.00]

## Communities (215 total, 20 thin omitted)

### Community 0 - "BizOne Server Core & Tenant"
Cohesion: 0.02
Nodes (179): POST(), POST(), GET(), POST(), handler(), POST(), ACCESS_TOKEN_MAX_SECONDS, ALLOWED_CLIENTS (+171 more)

### Community 1 - "BizOne UI Shared Helpers"
Cohesion: 0.04
Nodes (168): metadata, Page(), AdjustModal(), CashFundForm(), TransferModal(), CashFundsClient(), DepositModal(), DepositSessions() (+160 more)

### Community 2 - "BizOne Notifications & Campaigns"
Cohesion: 0.03
Nodes (166): AUDIENCES, COMMON_VARIABLES, EVENT_TYPES, eventDef(), EventOptionField, eventOptions(), isEventType(), isVisibleTo() (+158 more)

### Community 3 - "POS Invoices & Payments"
Cohesion: 0.04
Nodes (158): invalidate(), bizoneError(), ErrorCode, forbidden(), rateLimited(), TRPC_CODE_MAP, orderGoodsRevenue(), pointsFor() (+150 more)

### Community 4 - "tRPC Client & Inventory UI"
Cohesion: 0.03
Nodes (146): metadata, NotificationPreferencesPage(), instant, metadata, OrderDetailPage(), Props, submit(), submit() (+138 more)

### Community 5 - "Project Plan Overview"
Cohesion: 0.03
Nodes (146): Audit mutation tRPC + bizoneError, 12 modules BizOne, Phạm vi chi nhánh (X-Branch-ID, branchScope), Quỹ tiền: biến động chỉ thêm qua postMovement, CI GitHub Actions (format, lint, typecheck, test, build), Hoa hồng là dữ liệu dẫn xuất, Conventions API (response, error code, phân trang, rate limit), Tra soát DSP-… và chứng từ đính kèm (+138 more)

### Community 6 - "Handover Documentation"
Cohesion: 0.04
Nodes (114): Connector and Plugin Management, Partner Secret Rotation, Payment Partner Configuration, Signed Connector Plugin Install and Upgrade, Circuit breaker and connector health settings, Four irreplaceable encryption keys, Keycloak clients, Keycloak realms bizone and payment-hub (+106 more)

### Community 7 - "User & Admin Guides"
Cohesion: 0.03
Nodes (108): Admin Troubleshooting Tables, Administration Work Schedule, Bank Statement File Format, bizone-api Keycloak Service Account, BizOne Audit Log, BizOne Known Limitations (Admin), BizOne Notification Configuration, BizOne Notification Events (+100 more)

### Community 8 - "Mobile PWA App"
Cohesion: 0.04
Nodes (97): @trpc/server, manifest(), metadata, MobileDashboardPage(), metadata, MobileNotificationsPage(), instant, metadata (+89 more)

### Community 9 - "Project Progress & Reviews"
Cohesion: 0.04
Nodes (123): Quy trình 7 bước B1–B7 mỗi phiên, P6.4 PWA Mobile App, P6.5 Performance Optimization, P6.6 Security Hardening, P7.2 Audit Log — Payment Hub, P7.5 Disaster Recovery & Monitoring, #123/#183 — Nguy cơ hoàn tiền 2 lần do Idempotency-Key bị nhả, #131/#132 — Hoàn trả đơn online không điều chỉnh hoá đơn; hoa hồng đơn online (+115 more)

### Community 10 - "BizOne Page Layouts"
Cohesion: 0.03
Nodes (90): metadata, Page(), metadata, Page(), metadata, Page(), metadata, Page() (+82 more)

### Community 11 - "Website Orders & Store API"
Cohesion: 0.04
Nodes (111): Ctx, GET(), POST(), POST(), reply(), cached(), stableKey(), normalizeOrderSource() (+103 more)

### Community 12 - "Staff Privileges & RBAC"
Cohesion: 0.03
Nodes (102): capabilitiesOf(), CatalogPermission, GRANTS, MODULE_LABELS, PERMISSION_CATALOG, permissionCode(), SYSTEM_ROLE_CODES, SYSTEM_ROLES (+94 more)

### Community 13 - "POS Frontend"
Cohesion: 0.04
Nodes (91): CustomerDisplayPage(), Display(), metadata, Props, ApiAuth, CartPanel, CartPanelHandle, CartPanelProps (+83 more)

### Community 14 - "Redis & Tenant Services"
Cohesion: 0.04
Nodes (90): checkDatabase(), checkDatabases(), DbCheck, GET(), GET(), lowStockChannel(), hashPassword(), newCustomerToken() (+82 more)

### Community 15 - "BizOne UI Kit"
Cohesion: 0.03
Nodes (79): metadata, NotificationDeliveriesPage(), metadata, NotificationSettingsPage(), metadata, NotificationTemplatesPage(), COLUMNS, Product (+71 more)

### Community 16 - "Attendance & Commissions"
Cohesion: 0.05
Nodes (92): notFound(), fmtVnd(), AssignShiftInput, CommissionRuleInput, dateKeysBetween(), dbDate(), vnDateKey(), vnMonthRange() (+84 more)

### Community 17 - "Inventory Service"
Cohesion: 0.07
Nodes (87): getPrisma(), CreateAuditLogInput, createAuditLogSchema, ListAuditLogsInput, listAuditLogsSchema, CompleteStockTakeInput, completeStockTakeSchema, CreateStockTakeInput (+79 more)

### Community 18 - "Payment Hub Workers & Queues"
Cohesion: 0.05
Nodes (84): clusterAuth(), clusterNodes(), createRedis(), describeError(), globalForRedis, isClusterMode(), queuePrefix(), redisRetryOptions() (+76 more)

### Community 19 - "Reconciliation Service"
Cohesion: 0.05
Nodes (84): PUT(), GET(), GET(), GET(), POST(), GET(), GET(), POST() (+76 more)

### Community 20 - "Requirements Specifications"
Cohesion: 0.04
Nodes (75): Advanced AI Feature Group, BizOne Feature Outline (12 groups), Advanced Features Module (ADV-01..05), BRD Functional Modules (POS, Product, Warehouse, CRM, Order, Staff, Reports, Supplier, Omni, Accounting, Marketing), Counter Sale and Multi-channel Sync Flows, Dual-screen POS Model, Non-functional Requirements NFR-01..19, Proposed Layered Architecture and Technology Stack (+67 more)

### Community 21 - "Webhook Config & Audit Logger"
Cohesion: 0.06
Nodes (71): Ctx, DELETE(), GET(), PUT(), POST(), PUT(), POST(), POST() (+63 more)

### Community 22 - "Accounting UI & Formatting"
Cohesion: 0.08
Nodes (72): @trpc/client, AccountingOverview(), Line(), CashFlow(), FinanceReports(), Flow, FlowTable(), Pnl (+64 more)

### Community 23 - "Webhook Delivery"
Cohesion: 0.06
Nodes (73): decryptSecret(), createPrismaClient(), getPrisma(), globalForPrisma, poolSize(), WebhookEvent, runSyncPendingPayments(), SYNC_AFTER_S (+65 more)

### Community 24 - "Connector Manager"
Cohesion: 0.05
Nodes (71): alertIfDown(), builtinMethods(), checkClashes(), checkConfig(), checkConnectorHealth(), ConnectorAdminError, DEGRADED_LATENCY_MS, getConnector() (+63 more)

### Community 25 - "Uptime Monitor & Sentry"
Cohesion: 0.05
Nodes (66): onRequestError(), register(), MAX_DATA_BYTES, sanitize(), SECRET_KEY, buildEvent(), CaptureContext, captureMessage() (+58 more)

### Community 26 - "BizOne Sales Reports"
Cohesion: 0.07
Nodes (70): dateKey, exportReportSchema, id, InventoryReportInput, inventoryReportSchema, PromotionReportInput, promotionReportSchema, REPORT_TYPES (+62 more)

### Community 27 - "Payment Hub Dashboard"
Cohesion: 0.06
Nodes (65): fmtDateTime(), fmtRelative(), fmtTime(), DashboardAlerts(), STYLE, DashboardClient(), Panel(), Props (+57 more)

### Community 28 - "Payment Hub Sessions & Pages"
Cohesion: 0.08
Nodes (50): AuditLogPage(), instant, ConnectorsPage(), instant, DashboardPage(), instant, DisputeDetailPage(), instant (+42 more)

### Community 29 - "Dispute UI"
Cohesion: 0.06
Nodes (61): call(), disputeApi, DisputeApiError, DisputeListMeta, Envelope, messageFor(), SubmitReport, channelHint() (+53 more)

### Community 30 - "BizOne Extension Tasks"
Cohesion: 0.05
Nodes (66): Issue #16 — VNPay sandbox credential pending, Issue #54 — BizOne layout/sidebar not responsive, Issue #56 — Suspense fallback stuck on reload of same URL, Issue #65 — Cost price method by purchase lot undecided, #65 — Nhận hàng chưa cập nhật giá vốn, Issue #85 — Zalo OA channel missing, Issue #98 — staff:write can grant admin role (privilege escalation), Attendance check-in/out with grace minutes (+58 more)

### Community 31 - "Crypto, Seeds & Load Test"
Cohesion: 0.05
Nodes (44): args, challenge, jar, KEYCLOAK, location, state, verifier, issueApiKey() (+36 more)

### Community 32 - "BizOne Auth Shell"
Cohesion: 0.06
Nodes (50): metadata, MobileLayout(), PosLayout(), metadata, PosPage(), metadata, PosSessionPage(), currentUser() (+42 more)

### Community 33 - "ZaloPay Connector"
Cohesion: 0.08
Nodes (39): POST(), answer(), handleZalopayCallback(), Json, parseCallbackData(), PREFERRED_METHODS, zalopayApiBase(), ZalopayConnector (+31 more)

### Community 34 - "MoMo Connector"
Cohesion: 0.07
Nodes (41): POST(), fail(), handleMomoIpn(), noContent(), Json, momoApiBase(), MomoConnector, MomoDuplicateOrderError (+33 more)

### Community 35 - "Partner Config Service"
Cohesion: 0.09
Nodes (53): GET(), Ctx, GET(), PUT(), POST(), GET(), POST(), ADMIN_READ_ROLES (+45 more)

### Community 36 - "Partner Config UI"
Cohesion: 0.08
Nodes (50): ApiCallError, call(), fmtDateTime(), partnerApi, PartnerPayload, PartnerCard(), PartnerCardProps, Field() (+42 more)

### Community 37 - "VietQR Generator"
Cohesion: 0.07
Nodes (52): GET(), MerchantContext, err(), Format, FORMATS, generateSchema, getQuerySchema, handleGenerateQr() (+44 more)

### Community 38 - "Connector Interface"
Cohesion: 0.07
Nodes (33): CONNECTOR_API_VERSION, IConnector, MaybePromise, PaymentConnector, QrRequest, callbackKeysResult, check(), createResult (+25 more)

### Community 39 - "Refund Service"
Cohesion: 0.07
Nodes (51): RefundHistoryProps, checkRefundAmount(), evaluateRefund(), formatRefundCode(), REFUND_ERROR_STATUS, RefundAmountCheck, RefundCapabilityInfo, refundCheckDelayMs() (+43 more)

### Community 40 - "Route Engine"
Cohesion: 0.08
Nodes (51): Ctx, DELETE(), Ctx, GET(), PUT(), GET(), authorize(), describeRoutes() (+43 more)

### Community 41 - "Product Service"
Cohesion: 0.08
Nodes (49): conflict(), cellValue(), exportProductsToExcel(), ExportRow, FIELD_LABELS, generateProductTemplate(), importIssueMessage(), ImportResult (+41 more)

### Community 42 - "Transaction & Refund Routes"
Cohesion: 0.10
Nodes (49): POST(), POST(), GET(), isInfraError(), claimIdempotency(), completeIdempotency(), Entry, IDEMPOTENCY_KEY_MAX (+41 more)

### Community 43 - "Payment Hub Proxy & Security"
Cohesion: 0.08
Nodes (46): isTokenAttackFailure(), clientIp(), HeaderSource, rateLimitClient(), UNTRUSTED_CLIENT, blocksCrossSiteWrite(), buildCsp(), checkOrigin() (+38 more)

### Community 44 - "Payment Hub Task Results"
Cohesion: 0.07
Nodes (46): Issue #100 — MoMo sandbox unreachable / placeholder credential, #100/#104 — Chờ sandbox MoMo / ZaloPay thật, Issue #104 — ZaloPay sandbox credential pending, #108 — Hoàn tiền VNPay/MoMo mơ hồ nằm Processing chờ xác nhận tay, Issue #19 — Late payment after expiry, #20 — Cấp tenant mới làm tay, chưa có registry, Issue #7/#15 — No browser OIDC login for pages, Dashboard alerts (ALERT_RULES: abnormal failures, failed webhooks, stuck outbox) (+38 more)

### Community 45 - "Report API Routes"
Cohesion: 0.09
Nodes (46): GET(), GET(), GET(), GET(), GET(), GET(), GET(), isDashboardPeriod() (+38 more)

### Community 46 - "BizOne Core MVP Tasks"
Cohesion: 0.07
Nodes (42): POS Screen Mockup, Products Screen Mockup, Warehouse Screen Mockup, CRM Screen Mockup, Orders Screen Mockup, P2.1 Product Module — API, P2.3 Inventory Module — API, P2.4 Inventory Module — UI (+34 more)

### Community 47 - "Stock-Take & Transfer UI"
Cohesion: 0.06
Nodes (42): metadata, StockTakePage(), metadata, NewTransaction(), NewTransactionPage(), Props, BarcodeScanInput, BarcodeScanInputHandle (+34 more)

### Community 48 - "Payment Results & IPN"
Cohesion: 0.08
Nodes (43): Ctx, GET(), POST(), GET(), flatten(), handlePluginIpn(), NULL_BODY_STATUS, Outcome (+35 more)

### Community 49 - "Dispute Service"
Cohesion: 0.09
Nodes (48): answerEffect(), canTransition(), disputeEligibility(), DisputeErrorCode, formatDisputeCode(), isOpen(), parseEmailList(), publishEvent() (+40 more)

### Community 50 - "Payment Hub Report Logic"
Cohesion: 0.08
Nodes (50): vnDateKey(), addDays(), addRevenue(), addRow(), bucketKey(), bucketLabel(), bucketsIn(), buildRevenueReport() (+42 more)

### Community 51 - "Connector Plugin Tests & Tools"
Cohesion: 0.06
Nodes (28): fflate, fflate@^0.8.3, arg(), embedHost(), main(), pack(), sha256(), signedMessage() (+20 more)

### Community 52 - "Payment Hub Notifications"
Cohesion: 0.08
Nodes (40): POST(), GET(), GET(), PUT(), err(), EVENT, handleGetSettings(), handleListNotifications() (+32 more)

### Community 53 - "Payment Hub Report UI"
Cohesion: 0.13
Nodes (42): fmtDay(), fmtInt(), fmtVnd(), fmtVndShort(), WEEKDAYS, KIND_LABELS, ReconciliationReport(), STATUS_BADGE (+34 more)

### Community 54 - "Marketplace Order & Product Sync"
Cohesion: 0.12
Nodes (46): channelPrice(), MARKETPLACE_NAME, plannedTransition(), tenantRegistry(), connection(), everyTenant(), getOmniSyncQueue(), globalForQueue (+38 more)

### Community 55 - "Marketplace Connectors"
Cohesion: 0.10
Nodes (41): appSecretProof(), BatchRequest, env(), failure(), graph(), GraphError, itemsBatch(), longLived() (+33 more)

### Community 56 - "Payment Hub OIDC Client"
Cohesion: 0.09
Nodes (25): exchanges, base64UrlDecode(), base64UrlEncode(), canRefresh(), decodeJwt(), Listener, LoginError, needsRefresh() (+17 more)

### Community 57 - "Transaction Archive & Scale"
Cohesion: 0.09
Nodes (41): ARCHIVABLE_STATUSES, ArchiveSettings, archiveSettings(), expiredPartitions(), intEnv(), lastBoundMonth(), monthKey(), monthsAgo() (+33 more)

### Community 58 - "Marketing UI"
Cohesion: 0.09
Nodes (40): metadata, Page(), metadata, Page(), instant, metadata, Page(), FlashDetail (+32 more)

### Community 59 - "Webhook UI"
Cohesion: 0.10
Nodes (35): call(), Envelope, fmtTime(), ManualSendResult, webhookApi, WebhookApiError, WebhookPayload, MerchantOption (+27 more)

### Community 60 - "Ledger Service"
Cohesion: 0.11
Nodes (45): categoryAccepts(), directionOf(), docCode(), nextSeq(), opposite(), RecordType, subtreeIds(), wouldCycle() (+37 more)

### Community 61 - "Object Storage"
Cohesion: 0.09
Nodes (23): RFC-3986, assertKey(), canonicalQuery(), decodeXml(), encodePath(), getStorage(), globalForStorage, hmac() (+15 more)

### Community 62 - "BizOne Docker Compose"
Cohesion: 0.05
Nodes (45): build, container_name, depends_on, env_file, environment, ports, restart, command (+37 more)

### Community 63 - "Accounting Reports"
Cohesion: 0.10
Nodes (43): Aging, AGING_BUCKETS, AgingBucket, agingBucket(), applyMovement(), CategoryNode, daysOverdue(), docPrefix() (+35 more)

### Community 64 - "Payment Hub Dependencies"
Cohesion: 0.06
Nodes (43): lightningcss-darwin-arm64, lightningcss-linux-arm64-gnu, lightningcss-linux-x64-gnu, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, nodemailer@^10.4.1, @prisma/adapter-mariadb@^7.10.1, tw-animate-css@^1.4.0 (+35 more)

### Community 65 - "BizOne OIDC Client"
Cohesion: 0.10
Nodes (21): exchanges, base64UrlDecode(), base64UrlEncode(), canRefresh(), decodeJwt(), Listener, LoginError, needsRefresh() (+13 more)

### Community 66 - "Transaction Detail & Refund UI"
Cohesion: 0.09
Nodes (35): DisputeHistory(), Envelope, post(), refundApi, RefundApiError, fmtDate(), formatVnd(), RefundForm() (+27 more)

### Community 67 - "Audit Service"
Cohesion: 0.11
Nodes (36): GET(), GET(), GET(), GET(), vnRangeUtc(), authorize(), err(), filterOf() (+28 more)

### Community 68 - "Dispute Routes"
Cohesion: 0.14
Nodes (35): Ctx, DELETE(), GET(), POST(), POST(), Ctx, GET(), PUT() (+27 more)

### Community 69 - "Health Checks & Heartbeat"
Cohesion: 0.09
Nodes (34): GET(), GET(), GET(), beat(), HEARTBEAT_INTERVAL_MS, heartbeatKey(), HeartbeatRole, heartbeatTtlMs() (+26 more)

### Community 70 - "BizOne Dependencies"
Cohesion: 0.06
Nodes (40): web-push, dependencies, bullmq@^6.6.0, cn@^0.5.2, exceljs@^4.4.0, ioredis@^6.0.0, jose@^6.2.15, next@16.4.6 (+32 more)

### Community 71 - "Storefront Dependencies"
Cohesion: 0.06
Nodes (40): eslint@^9, eslint-config-next@16.4.6, prettier-plugin-tailwindcss@^0.8.1, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^20, @types/react-dom@^19, typescript@^5 (+32 more)

### Community 72 - "Transaction State Machine"
Cohesion: 0.09
Nodes (34): GET(), notFound(), ok(), GET(), ok(), positiveInt(), fetchTxn(), handleGetTransaction() (+26 more)

### Community 73 - "Payment Hub User Requirements"
Cohesion: 0.11
Nodes (30): Admin transaction management, MoMo IPN, VNPay IPN, ZaloPay callback, Payment Hub Acceptance Criteria, Complete payment flow, Connector interface (createTransaction, processResult, refund, verifySignature), MoMo integration (+22 more)

### Community 74 - "OAuth2 & Keycloak Spec"
Cohesion: 0.08
Nodes (31): Demo Users per Realm Role, Dev Realms bizone, payment-hub, partners and Clients, API Token Validation Middleware, BizOne to PayHub Client Credentials Flow (payhub-api), Client bizone-api (confidential service account), Client bizone-frontend (public, PKCE S256), Client payhub-admin-console and Admin Roles, Custom JWT Claims tenant_id and branch_ids (+23 more)

### Community 75 - "Connector & Webhook Tasks"
Cohesion: 0.08
Nodes (24): P3.5 Partner Config UI, BizOne POST /api/webhooks/payhub (HMAC + chống trùng), Connector registry (payment_method ↔ connector), initiatePayment (Created→Pending), #16 — Chờ credential VNPay sandbox, #182 — GD đã thanh toán bị trả về Pending (đã sửa), #19/#115 — Thanh toán muộn cho GD đã hết hạn, đối soát không đổi trạng thái, #24 — VietQR chưa có xác nhận báo có tự động (+16 more)

### Community 76 - "Plugin Sandbox & Migration Tests"
Cohesion: 0.06
Nodes (21): names, root, fakeRedis, store, ALLOWED_BUILTINS, CALLABLE, FORBIDDEN_PROCESS, hostAllowed() (+13 more)

### Community 77 - "Promotion Service"
Cohesion: 0.12
Nodes (38): BuyXGetYInput, ComboInput, CreateFlashSaleInput, FlashItemInput, ListFlashSalesInput, MarketingReportInput, UpdateFlashSaleInput, assertBxgyRefs() (+30 more)

### Community 78 - "Payment Page & Routing"
Cohesion: 0.08
Nodes (30): GET(), clientIp(), esc(), FINAL_PAGES, handlePayEntry(), qrBody(), renderPicker(), TONE_COLOR (+22 more)

### Community 79 - "Audit Log UI"
Cohesion: 0.11
Nodes (28): ACTION_LABELS, auditApi, AuditApiError, AuditKind, AuditQuery, call(), fmtTime(), messageOf() (+20 more)

### Community 80 - "Merchant API Auth"
Cohesion: 0.11
Nodes (32): isEncrypted(), buildSigningString(), isTimestampFresh(), sha256Hex(), SIGNATURE_MAX_SKEW_SECONDS, signRequest(), verifyRequestSignature(), getIdempotencyRecord() (+24 more)

### Community 81 - "Token Authentication"
Cohesion: 0.12
Nodes (29): POST(), POST(), POST(), ACCESS_TOKEN_MAX_SECONDS, ALLOWED_CLIENTS, authenticateToken(), extractBearerToken(), getJWKS (+21 more)

### Community 82 - "Accounting API"
Cohesion: 0.08
Nodes (34): adjustFundSchema, amount, CancelRecordInput, cancelRecordSchema, CreateCategoryInput, createCategorySchema, createFundSchema, CreateRecordInput (+26 more)

### Community 83 - "Notification Center & Navigation"
Cohesion: 0.10
Nodes (23): UserMenu(), listeners, setMobileNav(), useMobileNav(), call(), notificationApi, NotificationApiError, NotificationPage (+15 more)

### Community 84 - "Staff & Shift UI"
Cohesion: 0.11
Nodes (32): AttendancePage(), metadata, AttendanceClient(), DetailTable(), Row, Sheet, STATUS, StatusBadge() (+24 more)

### Community 85 - "Customer CRM Service"
Cohesion: 0.14
Nodes (30): AdjustPointsInput, adjustPointsSchema, CreateCustomerInput, createCustomerSchema, CreateDebtInput, createDebtSchema, ListCustomersInput, listCustomersSchema (+22 more)

### Community 86 - "Product List UI"
Cohesion: 0.08
Nodes (21): metadata, ProductsPage(), CategoryItem(), CategoryNode, CategoryTree(), CategoryTreeProps, ImportDialog(), ImportDialogProps (+13 more)

### Community 87 - "Branch Service"
Cohesion: 0.14
Nodes (30): BRANCH_CONFIG_KEYS, BranchConfigKey, branchFieldsSchema, CreateBranchInput, createBranchSchema, SetBranchConfigInput, setBranchConfigSchema, UpdateBranchInput (+22 more)

### Community 88 - "Dashboard & Cache"
Cohesion: 0.14
Nodes (29): superjson, CACHE_TTL, cacheKey(), CacheNamespace, entryKey(), inflight, verKey(), vnDayRange() (+21 more)

### Community 89 - "Coupon Service"
Cohesion: 0.11
Nodes (33): CouponUsageInput, CreateCouponInput, IssueVouchersInput, ListCouponsInput, ListVouchersInput, UpdateCouponInput, assertCategories(), assertCodeFree() (+25 more)

### Community 90 - "Realtime WebSocket Server"
Cohesion: 0.09
Nodes (20): canReceive(), REALTIME_CHANNEL, RealtimeEvent, DashboardRelay, DashboardScope, message(), scopeKey(), THROTTLE_MS (+12 more)

### Community 91 - "Reports, Recon & Dispute Tasks"
Cohesion: 0.10
Nodes (31): Metabase không thuộc dự án, Reports Screen Mockup, P4.2 Reports Module — API & UI, P5.5 Payment Hub Reports, #117 — Phí giao dịch là ước tính theo biểu phí hiện hành, #120 — Chưa đối tác nào có API tra soát (email / thủ công), API Source: per-transaction getStatus lookup, Daily Reconciliation Job (recon-daily, 00:00 VN) (+23 more)

### Community 92 - "Order Service"
Cohesion: 0.14
Nodes (29): CancelOrderInput, cancelOrderSchema, CreateOrderInput, createOrderSchema, CreateRefundInput, createRefundSchema, ListOrdersInput, listOrdersSchema (+21 more)

### Community 93 - "Cash Funds"
Cohesion: 0.14
Nodes (32): Direction, AdjustFundInput, CreateFundInput, DepositSessionInput, FundLedgerInput, ListFundsInput, TransferInput, UpdateFundInput (+24 more)

### Community 94 - "Marketplace Listing & Signing"
Cohesion: 0.10
Nodes (28): BizOrderStatus, catalogLink(), channelStock(), FINAL_STATUSES, LISTING_STATUS_LABEL, mapLazadaStatus(), mapMarketStatus(), mapShopeeStatus() (+20 more)

### Community 95 - "Pricing & Cart"
Cohesion: 0.11
Nodes (27): CartLine, computeCart(), couponDiscount(), CouponRule, PricedLine, Ranking, RANKINGS, summarizePromotions() (+19 more)

### Community 96 - "BizOne User Requirements"
Cohesion: 0.16
Nodes (30): Customers API, Inventory API, Marketing API, Suppliers and purchase orders API, BizOne acceptance criteria, BizOne notification types and channels, Omni channel online order flow, Persona Ban Hung (Warehouse Staff) (+22 more)

### Community 97 - "Reconciliation UI"
Cohesion: 0.14
Nodes (25): call(), Envelope, messageOf(), PageMeta, reconApi, ReconApiError, ReconPartner, Props (+17 more)

### Community 98 - "Report Service Queries"
Cohesion: 0.10
Nodes (29): Envelope, get(), messageOf(), PageMeta, ReportApiError, PAID_STATUSES, ReconFilters, ReportFormat (+21 more)

### Community 99 - "Payment Hub API Design"
Cohesion: 0.14
Nodes (20): Orders API, Admin dashboard endpoint, Connector management API, Create transaction endpoint, Dispute API (P5.6), Merchant refund endpoint, Merchants and API keys management, Partner configuration API (+12 more)

### Community 100 - "Supplier Service"
Cohesion: 0.12
Nodes (30): isOverdue(), CreateSupplierInput, ListSuppliersInput, PriceComparisonInput, RecordPaymentInput, SupplierHistoryInput, UpdateSupplierInput, dateOnly() (+22 more)

### Community 101 - "Marketing Validators & Routers"
Cohesion: 0.09
Nodes (27): buyXGetYSchema, bxgyBase, CHANNELS, comboSchema, couponBase, couponCode, couponUsageSchema, dateKey (+19 more)

### Community 102 - "Keycloak Compose"
Cohesion: 0.07
Nodes (29): KC_BOOTSTRAP_ADMIN_PASSWORD, KC_BOOTSTRAP_ADMIN_USERNAME, KC_DB, KC_DB_PASSWORD, KC_DB_SCHEMA, KC_DB_URL, KC_DB_USERNAME, KC_FEATURES (+21 more)

### Community 103 - "Purchase Orders"
Cohesion: 0.15
Nodes (29): netUnitCost(), paymentTermDays(), CancelPoInput, CreatePoInput, ListPoInput, PoItemInput, ProductLookupInput, ReceivePoInput (+21 more)

### Community 104 - "Report Export"
Cohesion: 0.13
Nodes (29): csvCell(), formatDay(), MAX_EXPORT_ROWS, RECON_DAY_STATUS_LABELS, REPORT_TITLES, ReportType, toCsv(), Cell (+21 more)

### Community 105 - "Storefront Checkout & Session"
Cohesion: 0.15
Nodes (26): addToCartAction(), placeOrderAction(), updateCartAction(), CheckoutPage(), metadata, RootLayout(), CheckoutForm(), addToCart() (+18 more)

### Community 106 - "Marketplace OAuth Channels"
Cohesion: 0.17
Nodes (24): GET(), readCookie(), decryptSecret(), encryptionKeyConfigured(), EncryptionKeyError, encryptSecret(), isEncrypted(), key() (+16 more)

### Community 107 - "Payment Hub README"
Cohesion: 0.11
Nodes (26): BizOne health check (GET /api/health), Payment Hub AGENTS.md, next dev generated agent-rules block (Payment Hub), Next.js version with breaking changes (Payment Hub), Payment Hub README, Payment Hub app process (:4000), build:jobs esbuild bundle (dist/), Payment Hub Docker compose stack (+18 more)

### Community 108 - "Payment Hub Compose Services"
Cohesion: 0.08
Nodes (28): condition, depends_on, depends_on, condition, condition, app, cache, db (+20 more)

### Community 109 - "VNPay Connector"
Cohesion: 0.18
Nodes (19): QUERY_RESPONSE_FIELDS, REFUND_RESPONSE_FIELDS, VNPAY_SANDBOX_PAY_URL, VnpayConnector, bankCodeFor(), buildSignData(), encodeVnp(), formatVnpDate() (+11 more)

### Community 110 - "Storefront Security"
Cohesion: 0.14
Nodes (23): blocksCrossSiteWrite(), buildCsp(), checkOrigin(), CORS_ALLOW_HEADERS, corsHeaders(), CspOptions, DENIED_FEATURES, HeaderSource (+15 more)

### Community 111 - "Idempotency & Benchmarks"
Cohesion: 0.09
Nodes (19): claimIdempotencyKey(), getIdempotencyRecord(), getRedis(), IdempotencyRecord, releaseIdempotencyKey(), setIdempotencyDone(), setIdempotencyPending(), all (+11 more)

### Community 112 - "Storefront Actions"
Cohesion: 0.14
Nodes (20): server-only, cancelOrderAction(), CHECKOUT_FIELDS, keep(), loginAction(), logoutAction(), lookupOrderAction(), msg() (+12 more)

### Community 113 - "Lazada & Shopee Signing"
Cohesion: 0.16
Nodes (21): marketplaceConfigSchema, env(), failure(), flattenCategories(), LzBody, request(), s(), tokensFrom() (+13 more)

### Community 114 - "Connector UI"
Cohesion: 0.15
Nodes (21): call(), connectorApi, ConnectorApiError, detailLines(), fmtDateTime(), json(), ConnectorCard(), run() (+13 more)

### Community 115 - "Statement Parsing"
Cohesion: 0.15
Nodes (21): extractTxnCode(), PartnerRecord, ALIASES, Field, mapColumns(), normalizeHeader(), parseAmount(), parseCsv() (+13 more)

### Community 116 - "Root Layouts"
Cohesion: 0.08
Nodes (9): geistMono, inter, metadata, RootLayout(), viewport, AuthProvider(), nextConfig, nextConfig (+1 more)

### Community 117 - "SSRF-Safe HTTP"
Cohesion: 0.15
Nodes (14): BlockedUrlError, getOnce(), guardedLookup(), isPrivateAddress(), safeFetch(), SafeFetchResult, TooLargeError, trustedHosts() (+6 more)

### Community 118 - "Omni Router"
Cohesion: 0.21
Nodes (23): maskStoreKey(), parseWebsiteConfig(), marketplace, omniRouter, asBizError(), disconnectMarketplace(), findChannel(), marketplaceCategories() (+15 more)

### Community 119 - "Storefront Pages"
Cohesion: 0.18
Nodes (17): AccountPage(), metadata, CartPage(), metadata, OrderPage(), metadata, OrdersPage(), AutoRefresh() (+9 more)

### Community 120 - "BizOne API Design"
Cohesion: 0.16
Nodes (13): BizOne API performance targets, BizOne API response envelope and error codes, BizOne API security checklist, BizOne API technology stack, BizOne JWT authentication, BizOne outgoing webhooks, BizOne roles and permissions (RBAC), Cash sessions API (+5 more)

### Community 121 - "Dev Dependencies"
Cohesion: 0.09
Nodes (23): @types/web-push, devDependencies, eslint-config-prettier@^10.1.8, prettier@^3.9.10, tsx@^4.23.15, @types/nodemailer@^8.0.2, @types/react@^19, @types/web-push@^3.6.4 (+15 more)

### Community 122 - "Penetration Test Script"
Cohesion: 0.21
Nodes (22): args, burst(), bzHeaders(), check(), cleanup(), created, csrf(), failed (+14 more)

### Community 123 - "Graceful Degradation"
Cohesion: 0.15
Nodes (16): POST(), GET(), POST(), GET(), GET(), GET(), POST(), captureException() (+8 more)

### Community 124 - "Transactions UI"
Cohesion: 0.14
Nodes (20): STATUS_CONFIG, StatusBadgeProps, TxnStatus, ApiResult, METHODS, STATUSES, TransactionsClient(), applySearch() (+12 more)

### Community 125 - "Keycloak Login Themes"
Cohesion: 0.14
Nodes (19): Theme đăng nhập Keycloak (bizone, payment-hub), bizone-mark.png (BizOne login logo), payment-hub-mark.svg (Payment Hub login logo), Keycloak themes README, BizOne login theme (realm bizone), Brand panel (footer.ftl, bzBrandPanel), Login CSS design tokens (bizone.css), Forgot password requires realm SMTP (+11 more)

### Community 126 - "Phase 8 Deployment"
Cohesion: 0.22
Nodes (22): #12/#13 — Docker BizOne thiếu process WS/worker; hàng đợi cart trong bộ nhớ, #178 — Uptime 99,9% chưa đo thật; MariaDB là điểm lỗi đơn, P8.10 — Sao lưu off-site + khôi phục theo thời điểm, P8.11 — Onboarding tenant, P8.12 — Sẵn sàng cao: Redis Cluster + MariaDB failover, P8.13 — Staging trên hạ tầng thật, P8.14 — Email, cảnh báo & đo uptime thật, P8.15 — Đo tải trên hạ tầng thật (+14 more)

### Community 127 - "Payment Hub Dev Dependencies"
Cohesion: 0.09
Nodes (22): jsqr, pngjs, @types/pngjs, esbuild@^0.28.2, shadcn@^4.23.0, @types/qrcode@^1.5.6, esbuild, shadcn (+14 more)

### Community 128 - "BizOne shadcn Config"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 129 - "Keycloak Admin Client"
Cohesion: 0.15
Nodes (17): admin(), assertTenant(), CreateKcUserInput, createUser(), deleteUser(), getUser(), kcFetch(), KcRole (+9 more)

### Community 130 - "Connector Admin Routes"
Cohesion: 0.24
Nodes (19): POST(), GET(), POST(), actorOf(), authorize(), err(), guard(), handleConnectorHealth() (+11 more)

### Community 131 - "Payment Hub shadcn Config"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 132 - "Payment Hub Scripts"
Cohesion: 0.09
Nodes (22): scripts, apikey:create, backup, backup:verify, build, build:jobs, db:generate, db:migrate (+14 more)

### Community 133 - "Backup & Restore Scripts"
Cohesion: 0.16
Nodes (15): decrypt_file(), die(), latest_set(), load_env_file(), log(), parse_db_url(), preflight_set(), record_run() (+7 more)

### Community 134 - "Storefront Store Resolution"
Cohesion: 0.19
Nodes (17): generateMetadata(), inter, Home(), href(), SORTS, generateMetadata(), load(), ProductPage() (+9 more)

### Community 135 - "Storefront API Client"
Cohesion: 0.15
Nodes (19): call(), CallOpts, CartItemInput, clientIp(), StoreApiError, Category, CreatedOrder, CustomerProfile (+11 more)

### Community 136 - "Wallet Redirects"
Cohesion: 0.22
Nodes (12): GET(), GET(), GET(), GET(), handleMomoRedirect(), renderPayPage(), handlePluginReturn(), handleVnpayRedirect() (+4 more)

### Community 137 - "Dispute Mail"
Cohesion: 0.16
Nodes (19): AnswerEffect, ATTACHMENT_MAX_BYTES, DISPUTE_STATUS_LABELS, DisputeEligibility, DisputeStatus, buildDisputeResultMail(), buildPartnerDisputeMail(), DisputeMailInput (+11 more)

### Community 138 - "Plugin Sandbox Process"
Cohesion: 0.20
Nodes (3): Pending, PluginSandbox, SandboxError

### Community 139 - "Product Form"
Cohesion: 0.12
Nodes (12): CategoryOption, DEFAULT_DATA, Field(), inputCls(), ProductForm(), handleSave(), validate(), ProductFormProps (+4 more)

### Community 140 - "Promotion Rules"
Cohesion: 0.13
Nodes (14): LinePromotion, addPromo(), applyPromotions(), BuyXGetYRule, ComboRule, EMPTY_PROMOS, FlashOffer, fmt() (+6 more)

### Community 141 - "Supplier API"
Cohesion: 0.13
Nodes (17): cancelPoSchema, createSupplierSchema, dateKey, listPoSchema, listSuppliersSchema, money, poFields, poItemSchema (+9 more)

### Community 142 - "Storefront UI Components"
Cohesion: 0.24
Nodes (13): FormState, LoginPage(), metadata, metadata, RegisterPage(), Variant, LoginForm(), RegisterForm() (+5 more)

### Community 143 - "Marketplace Registry"
Cohesion: 0.11
Nodes (7): MarketplaceCode, facebookConnector, lazadaConnector, CONNECTORS, MarketplaceConnector, shopeeConnector, tiktokConnector

### Community 144 - "Supplier Calculations"
Cohesion: 0.20
Nodes (17): addDays(), allocatePayment(), DebtStatus, debtStatus(), lineTotal(), OpenDebt, PoLine, PoTotals (+9 more)

### Community 145 - "BizOne TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 146 - "Demo Plugin Responses"
Cohesion: 0.15
Nodes (19): body, status, code, message, callback, responses, body, status (+11 more)

### Community 147 - "Payment Hub TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 148 - "Storefront TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 149 - "POS Sync Client"
Cohesion: 0.17
Nodes (8): POS_WS_PATH, POS_WS_PROTOCOL, PosClientEvent, PosServerEvent, localChannelName(), PosSyncClient, PosSyncMode, PosSyncOptions

### Community 150 - "Receipt Printer"
Cohesion: 0.14
Nodes (14): PaperWidth, BT_SERVICES, BtApi, BtDevice, BtService, DEFAULT_PRINTER, PrinterKind, PrinterSettings (+6 more)

### Community 151 - "BizOne Scripts"
Cohesion: 0.11
Nodes (18): scripts, build, build:jobs, db:generate, db:migrate, db:push, db:rename-migrations, db:seed (+10 more)

### Community 152 - "Architecture Design Skill"
Cohesion: 0.18
Nodes (17): System Scalability Checklist, Event-Driven Architecture Template, Microservices Architecture Template, Architecture Decision Record Template, Service Architecture Blueprint, API Gateway and Service Mesh Patterns, Architecture Trends 2026, Data Mesh Architecture (+9 more)

### Community 153 - "ESC/POS Encoding"
Cohesion: 0.19
Nodes (12): Builder, CMD, COLUMNS, encodeReceipt(), encodeTestPage(), fmtDate(), METHOD, money() (+4 more)

### Community 154 - "BizOne README & Setup"
Cohesion: 0.17
Nodes (14): BizOne AGENTS.md, next dev generated agent-rules block (BizOne), Next.js version with breaking changes (BizOne), BizOne Core README, BizOne Core app, npm run db:migrate, npm run db:push, BizOne Docker compose stack (+6 more)

### Community 155 - "Shared Frontend Dependencies"
Cohesion: 0.12
Nodes (16): lucide-react@^1.66.0, react-dom@19.3.0, lucide-react, react-dom, lucide-react@^1.66.0, react-dom@19.3.0, dependencies, lucide-react@^1.66.0 (+8 more)

### Community 156 - "Demo Plugin Manifest"
Cohesion: 0.12
Nodes (15): changelog, code, connectorType, coreCompatibility, description, entry, name, network (+7 more)

### Community 157 - "Owner Persona & Reports"
Cohesion: 0.20
Nodes (14): Accounting API, BizOne audit log API, Reports API, Staff API, System configuration API, Persona Anh Minh (Admin / Owner), UC-ACC-01/03 Income, expense and debts, UC-ACC-02 Cash funds (+6 more)

### Community 158 - "Held Carts & Pre-orders"
Cohesion: 0.20
Nodes (11): CartLine, HeldCartError, lineId(), MAX_HELD_CARTS, mergeLines(), splitLines(), cancelPreorderSchema, createInvoiceSchema (+3 more)

### Community 159 - "Payment Hub Compose Environment"
Cohesion: 0.19
Nodes (15): environment, environment, BACKUP_DIR, BACKUP_MONITOR, BACKUP_ON_START, BACKUP_RETENTION_DAYS, BACKUP_TIME, BACKUP_VERIFY (+7 more)

### Community 160 - "Performance Measurement"
Cohesion: 0.22
Nodes (14): Headless login script (scripts/auth/login.mjs), form#kc-form-login contract, npm run db:seed (reference data), Perf measurement README (P6.5), bench.mjs API benchmark, Bench token via Keycloak login script, Cold-cache measurement by cache version bump, Index review (database-indexing.sql) (+6 more)

### Community 161 - "Payment Hub Compose Cache"
Cohesion: 0.14
Nodes (13): command, container_name, image, ports, restart, volumes, name, services (+5 more)

### Community 162 - "BizOne Audit Log UI"
Cohesion: 0.23
Nodes (11): AuditLogPage(), metadata, actionBadge(), ACTIONS, AuditListOutput, AuditRow, AuditTable(), DetailModal() (+3 more)

### Community 163 - "Printer Settings"
Cohesion: 0.31
Nodes (12): KINDS, PrinterSettingsModal(), pair(), save(), test(), loadPrinterSettings(), nav(), pairBluetoothPrinter() (+4 more)

### Community 164 - "BizOne Dashboard UI"
Cohesion: 0.30
Nodes (10): DashboardPage(), metadata, DashboardClient(), DashboardData, DayDetail, DayDetailPanel(), fmtCompact(), PaymentPie() (+2 more)

### Community 165 - "Service Worker"
Cohesion: 0.24
Nodes (9): APP_SHELL, cacheablePage(), cacheFirst(), KNOWN, page(), pageKey(), PRECACHE_URLS, trim() (+1 more)

### Community 166 - "Compose Health Checks"
Cohesion: 0.48
Nodes (12): healthcheck, healthcheck, healthcheck, healthcheck, interval, retries, start_period, test (+4 more)

### Community 167 - "Compose Uptime Monitor"
Cohesion: 0.17
Nodes (12): MONITOR_STATE_FILE, MONITOR_TARGETS, command, container_name, environment, image, ports, profiles (+4 more)

### Community 168 - "Icons & Offline Screen"
Cohesion: 0.22
Nodes (10): badge-96.png (notification badge), icon.svg (BizOne icon), icon-192.png (PWA icon), icon-512.png (PWA icon), BizOne brand mark (white B, green dot on blue), icon-maskable-512.png (maskable PWA icon), offline.html (PWA offline page), PWA offline fallback screen (+2 more)

### Community 169 - "CI Workflow"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, on, pull_request, push (+1 more)

### Community 170 - "CI Steps"
Cohesion: 0.24
Nodes (10): steps, steps, if, name, run, uses, with, cache (+2 more)

### Community 171 - "Marketplace Webhooks"
Cohesion: 0.38
Nodes (6): POST(), POST(), POST(), handleMarketplacePush(), enqueueOmniSync(), findShopTenant()

### Community 172 - "Compose Backup Service"
Cohesion: 0.24
Nodes (10): build, build, container_name, image, restart, volumes, context, target (+2 more)

### Community 173 - "Compose Database"
Cohesion: 0.20
Nodes (10): command, container_name, environment, image, ports, restart, volumes, MARIADB_DATABASE (+2 more)

### Community 174 - "Demo Plugin Code"
Cohesion: 0.27
Nodes (5): callbackKeys(), createConnector(), toResult(), sign(), txnCodeOf()

### Community 175 - "Demo Plugin Config"
Cohesion: 0.20
Nodes (10): label, secret, config, apiKey, defaultEndpointProduction, defaultEndpointSandbox, secretKey, usesEndpoints (+2 more)

### Community 176 - "UI Buttons"
Cohesion: 0.33
Nodes (4): Button(), buttonVariants, Button(), buttonVariants

### Community 177 - "ESLint Configs"
Cohesion: 0.33
Nodes (3): eslintConfig, eslintConfig, eslintConfig

### Community 178 - "Storefront Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, dev, format, format:check, lint, start, test (+1 more)

### Community 179 - "CI Job Matrix"
Cohesion: 0.29
Nodes (8): strategy, app, jobs, app, include, strategy, fail-fast, matrix

### Community 180 - "CI Database Service"
Cohesion: 0.25
Nodes (8): env, image, options, ports, MARIADB_DATABASE, MARIADB_ROOT_PASSWORD, services, db

### Community 181 - "check & run"
Cohesion: 0.29
Nodes (7): defaults, name, runs-on, run, check, defaults, working-directory

### Community 182 - "mariadb & db.ts"
Cohesion: 0.38
Nodes (6): mariadb, createDbPool(), getDb(), globalForDb, poolSize(), mariadb@^3.5.4

### Community 183 - "payment-hub/app/layout.tsx & AuthProvider()"
Cohesion: 0.33
Nodes (5): geistMono, inter, metadata, RootLayout(), AuthProvider()

### Community 184 - "path & required"
Cohesion: 0.48
Nodes (7): env_file, env_file, path, required, env_file, env_file, env_file

### Community 185 - "worker & deploy"
Cohesion: 0.29
Nodes (7): replicas, worker, command, deploy, image, pull_policy, restart

### Community 186 - "env & env"
Cohesion: 0.40
Nodes (6): env, DATABASE_URL, NEXT_TELEMETRY_DISABLED, SEED_TENANT_ID, TENANT_DATABASES, env

### Community 187 - "pos/vietqr.ts & vietQrPayload()"
Cohesion: 0.53
Nodes (5): BankAccount, crc16(), field(), plainNote(), vietQrPayload()

### Community 188 - "app & container_name"
Cohesion: 0.33
Nodes (6): container_name, image, ports, restart, volumes, app

### Community 189 - "volumes & backups"
Cohesion: 0.33
Nodes (6): volumes, backups, cache-data, db-data, monitor-data, storage

### Community 190 - "refund & capabilities"
Cohesion: 0.33
Nodes (6): capabilities, refund, statusSync, async, partial, windowDays

### Community 191 - "merchantCode & label"
Cohesion: 0.33
Nodes (6): merchantCode, label, pattern, patternMessage, placeholder, secret

### Community 192 - "Disaster recovery and monito & Daily backup process (ops im"
Cohesion: 0.33
Nodes (6): Alerting: PagerDuty, e-mail, Sentry, Daily backup process (ops image), Disaster recovery and monitoring (P7.5), Backup encryption (BACKUP_ENCRYPTION_KEY_FILE), Manual backup / verify / restore commands, Off-site backup copy (BACKUP_UPLOAD_CMD)

### Community 193 - "backup-verify.sh & backup-verify.sh script"
Cohesion: 0.60
Nodes (5): fail(), finish(), ok(), backup-verify.sh script, warn()

### Community 197 - "migrations & name"
Cohesion: 0.67
Nodes (3): migrations, name, runs-on

## Ambiguous Edges - Review These
- `Gantt chart 20 tuần (P1–P8)` → `Build plan 6 phase (README)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `PROGRESS.md` → `BizOne API technology stack`  [AMBIGUOUS]
  documents/technical/API-Design-BizOne.md · relation: conceptually_related_to
- `Merchant Payment API with API Key and HMAC (create, lookup, refund, QR)` → `BizOne to PayHub Client Credentials Flow (payhub-api)`  [AMBIGUOUS]
  documents/technical/OAuth2-Keycloak-Spec.md · relation: conceptually_related_to
- `UC-TXN-03 Process payment result` → `Browser return pages`  [AMBIGUOUS]
  documents/technical/API-Design-PaymentHub.md · relation: conceptually_related_to

## Knowledge Gaps
- **99 isolated node(s):** `Data Mesh Architecture`, `Strangler Fig Pattern`, `Event-Driven Architecture Pattern`, `Microservices Architecture Pattern`, `System Scalability Checklist` (+94 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1954 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Merchant HMAC-SHA256 request signature` connect `Payment Hub API Design` to `Merchant API Auth`, `Payment Hub User Requirements`, `Project Plan Overview`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **What connects `Data Mesh Architecture`, `Strangler Fig Pattern`, `Event-Driven Architecture Pattern` to the rest of the system?**
  _99 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `BizOne Server Core & Tenant` be split into smaller, more focused modules?**
  _Cohesion score 0.022265288544358313 - nodes in this community are weakly interconnected._
- **Why does `Create transaction endpoint` connect `Payment Hub API Design` to `BizOne User Requirements`, `Payment Hub User Requirements`, `Payment Page & Routing`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `BizOne UI Shared Helpers` be split into smaller, more focused modules?**
  _Cohesion score 0.03939777683973547 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gantt chart 20 tuần (P1–P8)` and `Build plan 6 phase (README)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `PROGRESS.md` and `BizOne API technology stack`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._