# Editorial batch — 23 December 2026

## Pre-insertion duplicate audit (completed before the seed was created)

- Live public catalogue at [library/articles](https://ahmedelmadni.com/library/articles), browser-rendered all 62 cards including title, excerpt and URL. Cross-checked exact 62 distinct article URLs against the [live sitemap](https://ahmedelmadni.com/sitemap.xml); 12 category routes excluded. Read full visible bodies of the closest articles below. The anonymous direct REST query returned HTTP 403, but the browser-rendered public catalogue and article detail pages succeeded; no privileged data accessed.
- Main snapshot: `4d8be4a0fb35cfe0802d611f34416290576fe689`. Searched all Supabase/Drizzle migrations for article inserts, including original editorial seeds not yet necessarily published. 48 distinct slugs across eight files (some already live). Examined their titles, summaries and substantive nearby sections (including general IFRS 18 and cash-flow preparation, ERP Fatoora reconciliation, VAT guide, IFRS 15 five-step and ECL guide). Repository search for major inspection / component replacement / change orders / claims yielded no standalone corresponding article.
- All six open PRs (#607–#612) inspected via GitHub changed-filename listings; none changes article content, article routes or article migrations. Existing glossary/standards study lessons (including IAS 16/23) are not articles and remain unchanged. No user course file, company records, or past exam text used.
- Selection avoids substantive duplication, not just matching slugs. Subject-level intersections are explicit; the new articles focus on tasks not covered by generic explainers. No claim of search-volume rankings.

| Candidate | Closest live / staged material and actual angle | Decision |
|---|---|---|
| IFRS 18 general presentation / transition | Live IFRS 18 presentation, August updates and December IASB cash-flow agenda (tax flows and proposals); staged IFRS 18 financial statements preparation and generic cash-flow guide. | General article excluded. New article reconciles actual comparative IAS 7 indirect CFO/CFI/CFF classification, interest/dividends and unchanged cash; separates enacted rules from tentative proposals. |
| Saudi e-invoicing and VAT | Live small-business Fatoora covers two phases, notes as control; phase 2 article covers systems; VAT errors describes incorrect returns and credit notes in a broad checklist. Staged ERP Fatoora reconciliation mentions matching counts/values/rejections generally. | Keep only the specific credit-note legal trigger, three dates, original document reference, both parties’ journal entries and VAT period reconciliation. No new generic registration or wave guide. |
| IFRS 15 construction certificates/retention and contract asset | Live construction article includes this exact angle: progress measurement, numerical certificate/retention example and contract asset; staged five-step IFRS 15 guide generic. | **Rejected entirely before insertion.** Replaced with change-order contract modification decision IFRS 15:18–21 and claim constraint 50–59, numerical negative catch-up and claim release. The published article mentions unapproved change orders only as a common mistake; no worked modification or variable-consideration treatment. |
| ECL aging matrix | Live IFRS 9 ECL bank article and staged ECL practical guide overlap. | **Excluded before insertion.** Replaced with IAS 16 component replacement and major inspection accounting for equipment. Live year-end closing mentions depreciation overall, cost and construction articles focus on different tasks; no standalone component/major inspection article in the live or staged inventory. |

The four new original bilingual articles have individually verified numerical examples, FAQs, sources first and existing related-page URLs. All facts are educational and include dates/scope limitations. Official guidance is linked, not copied. Titles and excerpts use current SEO conventions; the existing renderer, cards, navigation and UI are untouched. Source verification date: 23 December 2026.

## Review / release gate

The reviewed migration creates only four **pending_review** records; no category/schema/policy changes or changes to old articles. No production migration is run from this PR. After Muse's review and merge, an authorized database operator can apply the migration to the site database. Existing admin article-review action publishes each record only on explicit approval (it sets published_at); merge alone is not publishing. Public RLS already exposes only published records. Internal links use existing public article URL references (official sources first); the existing internal-link registry is only used for same-category targets to avoid incorrect route/category joins. No permissions changed. Preview/test simulates publication exclusively against a local synthetic fixture.

## Published catalogue — 62 reviewed URLs
- https://ahmedelmadni.com/knowledge/financial-accounting/supplier-payables-payment-scheduling-liquidity
- https://ahmedelmadni.com/knowledge/cost-accounting/product-costing-pricing-small-businesses
- https://ahmedelmadni.com/knowledge/erp/choosing-accounting-system-small-business
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/late-filing-penalties-zakat-tax-returns
- https://ahmedelmadni.com/knowledge/financial-accounting/cash-flow-management-small-businesses
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/withholding-tax-saudi-arabia
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zakat-return-step-by-step-zatca-portal
- https://ahmedelmadni.com/knowledge/financial-accounting/construction-accounting-percentage-of-completion
- https://ahmedelmadni.com/knowledge/financial-accounting/end-of-service-benefit-saudi
- https://ahmedelmadni.com/knowledge/vat/zatca-e-invoicing-small-business
- https://ahmedelmadni.com/knowledge/vat/vat-return-common-mistakes
- https://ahmedelmadni.com/knowledge/financial-statements/year-end-closing-checklist
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zakat-calculation-equity-method
- https://ahmedelmadni.com/knowledge/financial-accounting/monthly-bank-reconciliation-guide
- https://ahmedelmadni.com/knowledge/ifrs/iasb-finalises-ias-37-provisions-amendments-december-2026
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/saudi-listed-companies-domestic-minimum-top-up-tax-2027
- https://ahmedelmadni.com/knowledge/vat/ksa-vat-article-50-input-tax-deduction-rules
- https://ahmedelmadni.com/knowledge/ifrs/saudi-zakat-ifrs-18-income-taxes-december-2026
- https://ahmedelmadni.com/knowledge/ifrs/iasb-december-2026-cash-flows-provisions-ifrs-17
- https://ahmedelmadni.com/knowledge/ifrs/ifrs-18-transfer-pricing-operating-profit-2027
- https://ahmedelmadni.com/knowledge/ifrs/ifrs-20-regulatory-assets-liabilities-compliance-roadmap
- https://ahmedelmadni.com/knowledge/ifrs/ifrs-18-alternative-income-taxes-amendments-november-2026
- https://ahmedelmadni.com/knowledge/ifrs/iasb-november-2026-crypto-assets-ifrs-16
- https://ahmedelmadni.com/knowledge/vat/rhq
- https://ahmedelmadni.com/knowledge/cma-professional/cbqs
- https://ahmedelmadni.com/knowledge/ifrs/ifrs-18
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zatca-updates-august-2026-wht-penalty-relief
- https://ahmedelmadni.com/knowledge/cma-professional/cma-2026-cbqs-final-transition
- https://ahmedelmadni.com/knowledge/ifrs/iasb-workplan-august-2026-ifrs18-ai
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zatca-penalty-relief-extension-rhq-2026
- https://ahmedelmadni.com/knowledge/cma-professional/cma-exam-changes-2026-cbqs
- https://ahmedelmadni.com/knowledge/ifrs/ifrs-updates-iasb-ifrs18-2026
- https://ahmedelmadni.com/knowledge/tax-accounting/transfer-pricing-ksa-guide
- https://ahmedelmadni.com/knowledge/financial-statements/consolidated-financials-ifrs10
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zakat-vs-tax-mixed-entities
- https://ahmedelmadni.com/knowledge/entrepreneurship/financial-modeling-startups
- https://ahmedelmadni.com/knowledge/entrepreneurship/cfo-as-a-service-model
- https://ahmedelmadni.com/knowledge/cost-accounting/target-costing-vs-kaizen
- https://ahmedelmadni.com/knowledge/financial-accounting/ifrs-9-ecl-model-banks
- https://ahmedelmadni.com/knowledge/audit/ai-in-audit-2026
- https://ahmedelmadni.com/knowledge/vat/vat-refund-non-resident-businesses
- https://ahmedelmadni.com/knowledge/excel/excel-dynamic-arrays-lambda
- https://ahmedelmadni.com/knowledge/excel/excel-power-query-accountants
- https://ahmedelmadni.com/knowledge/erp/sap-s4hana-migration-2027
- https://ahmedelmadni.com/knowledge/financial-statements/cash-flow-analysis-red-flags
- https://ahmedelmadni.com/knowledge/cost-accounting/activity-based-costing-modern
- https://ahmedelmadni.com/knowledge/tax-accounting/corporate-tax-uae-guide
- https://ahmedelmadni.com/knowledge/financial-accounting/ifrs-s1-s2-sustainability
- https://ahmedelmadni.com/knowledge/financial-accounting/ifrs-18-presentation-disclosure
- https://ahmedelmadni.com/knowledge/audit/isa-315-revised-risk-assessment
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zakat-new-executive-regulations-2025
- https://ahmedelmadni.com/knowledge/vat/vat-e-invoicing-phase2-ksa
- https://ahmedelmadni.com/knowledge/zakat-tax-ksa/zakat-tax-ksa-guide
- https://ahmedelmadni.com/knowledge/erp/erp-systems-intro
- https://ahmedelmadni.com/knowledge/entrepreneurship/financial-entrepreneurship
- https://ahmedelmadni.com/knowledge/financial-accounting/financial-accounting-foundations
- https://ahmedelmadni.com/knowledge/cost-accounting/cost-accounting-essentials
- https://ahmedelmadni.com/knowledge/excel/excel-for-accountants
- https://ahmedelmadni.com/knowledge/audit/audit-fundamentals
- https://ahmedelmadni.com/knowledge/vat/vat-saudi-arabia
- https://ahmedelmadni.com/knowledge/tax-accounting/tax-accounting-overview
- https://ahmedelmadni.com/knowledge/financial-statements/financial-statements-reading

## Saved article seed inventory — 48 slugs in eight files

**drizzle/migrations/0001_november_2026_iasb_articles.sql** (3)

- iasb-november-2026-crypto-assets-ifrs-16
- ifrs-18-alternative-income-taxes-amendments-november-2026
- ifrs-20-regulatory-assets-liabilities-compliance-roadmap

**supabase/migrations/20260701172958_59bd4a62-9a78-47d1-b09d-c0a8be1ed9b1.sql** (3)

- zatca-fines-waiver-extended-december-2026
- zatca-e-invoicing-wave-24-2026
- socpa-strategy-2026-2030

**supabase/migrations/20260801133414_20af8159-992b-4448-8805-bafa7b3ffdad.sql** (3)

- ifrs-updates-iasb-ifrs18-2026
- cma-exam-changes-2026-cbqs
- zatca-penalty-relief-extension-rhq-2026

**supabase/migrations/20260815120000_editorial_ifrs18_cma_zatca_articles.sql** (3)

- ifrs-18-standards-2026-update
- cma-cbq-exam-guide-2026
- zatca-compliance-invoicing-rhq-august-2026

**supabase/migrations/20260822090000_august_2026_ifrs_cma_zatca_articles.sql** (3)

- iasb-ifrs-august-2026-ifrs-18-20
- cma-cbq-final-preparation-september-october-2026
- zatca-tax-e-invoicing-august-2026-waves-24-25

**supabase/migrations/20260829120000_weekly_ifrs_cma_zatca_articles.sql** (3)

- ifrs-18-alternative-taxes-eba-august-2026
- cma-part-2-cbq-financial-decisions-risk-2026
- zatca-rett-developer-refunds-vat-august-2026

**supabase/migrations/20260830120000_ten_accounting_seo_articles.sql** (10)

- ifrs-18-financial-statements-practical-guide
- accounting-profit-vs-taxable-profit
- cash-flow-statement-preparation-guide
- saudi-vat-practical-guide
- real-estate-transaction-tax-exemptions
- cma-cbq-study-plan
- break-even-analysis-guide
- cost-variance-analysis-guide
- erp-fatoora-reconciliation-guide
- financial-kpis-management-dashboard

**supabase/migrations/20260907080000_twenty_accounting_articles.sql** (20)

- ifrs-9-expected-credit-loss-guide
- ifrs-10-consolidated-financial-statements-guide
- ias-24-related-party-disclosures-guide
- ifrs-15-revenue-recognition-five-step-model
- zakat-mixed-ownership-companies-saudi
- withholding-tax-saudi-arabia-guide
- zakat-tax-return-amendment-procedure
- transfer-pricing-documentation-saudi-arabia
- vat-ecommerce-digital-services-saudi
- vat-grouping-corporate-groups-guide
- activity-based-costing-implementation-guide
- job-order-vs-process-costing-guide
- financial-ratio-analysis-creditworthiness
- dupont-analysis-profitability-guide
- working-capital-cash-conversion-cycle
- coso-internal-control-framework-guide
- year-end-external-audit-closing-checklist
- choosing-erp-system-smes-saudi-arabia
- automating-bank-reconciliation-accounting-systems
- socpa-fellowship-saudi-cpa-exam-guide

