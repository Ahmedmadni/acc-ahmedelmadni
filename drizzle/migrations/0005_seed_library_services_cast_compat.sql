-- Services managed from /admin/library (type=service). Idempotent seed.
ALTER TYPE public.library_item_type ADD VALUE IF NOT EXISTS 'service';
INSERT INTO public.library_items (type,title_ar,title_en,description_ar,description_en,category_slug,tags,sort_order,is_published)
SELECT v.type::public.library_item_type, v.title_ar, v.title_en, v.description_ar, v.description_en, v.category_slug, v.tags, v.sort_order, v.is_published FROM (VALUES
('service','التقارير المالية','Financial Reports','تقارير شهرية وسنوية تعرض الأداء بوضوح.','Monthly & yearly performance reports.','reporting',ARRAY['financial-reports'],0,true),
('service','محاسبة التكاليف','Cost Accounting','تحليل تكاليف المشاريع والربحية بدقة.','Precise project cost & profitability.','operations',ARRAY['cost-accounting'],1,true),
('service','المطالبات المالية','Financial Claims','إعداد مطالبات المشاريع مع الاستشاريين.','Contractor claims with consultants.','reconciliation',ARRAY['financial-claims'],2,true),
('service','التسويات البنكية','Bank Reconciliation','مطابقة الحركات وتسوية الفروقات.','Match transactions & resolve variances.','reconciliation',ARRAY['bank-reconciliation'],3,true),
('service','الإقرار الضريبي (VAT)','VAT Filing','إعداد وتقديم إقرارات ضريبة القيمة المضافة عبر زاتكا.','Prepare & file VAT returns via ZATCA.','tax-zakat',ARRAY['vat-filing'],4,true),
('service','الإقرار الزكوي','Zakat Declaration','احتساب الوعاء الزكوي وإعداد الإقرار السنوي.','Compute zakat base & annual return.','tax-zakat',ARRAY['zakat-declaration'],5,true),
('service','استشارات مالية','Financial Consulting','استشارات لرفع الكفاءة المالية للأنشطة التجارية.','Advisory to lift financial efficiency.','consulting',ARRAY['financial-consulting'],6,true),
('service','لوحات Power BI','Power BI Dashboards','لوحات مؤشرات أداء تفاعلية بتحديث لحظي.','Live interactive KPI dashboards.','reporting',ARRAY['power-bi'],7,true),
('service','التحليل المالي','Financial Analysis','نسب السيولة والربحية والملاءة.','Liquidity, profitability, solvency ratios.','reporting',ARRAY['financial-analysis'],8,true),
('service','الميزانيات التقديرية','Budgeting & Forecast','بناء الميزانيات ومتابعة الانحرافات.','Build budgets & track variance.','operations',ARRAY['budgeting'],9,true),
('service','الرقابة الداخلية','Internal Controls','سياسات وضوابط لحماية أصول الشركة.','Policies to protect company assets.','operations',ARRAY['internal-controls'],10,true),
('service','القوائم المالية IFRS','IFRS Statements','قوائم مالية كاملة وفق المعايير الدولية.','Full IFRS-compliant statements.','reporting',ARRAY['ifrs-statements'],11,true),
('service','تسويات العملاء','Customer Reconciliation','تسوية أرصدة العملاء والموردين.','AR/AP balance reconciliation.','reconciliation',ARRAY['customer-reconciliation'],12,true),
('service','الدورة المستندية','Documentary Cycle','تصميم دورة مستندية محكمة لنشاطك.','Design a solid documentary cycle.','operations',ARRAY['documentary-cycle'],13,true),
('service','تطبيق IFRS','IFRS Adoption','دعم متكامل لتطبيق معايير IFRS.','Full IFRS implementation support.','reporting',ARRAY['ifrs-adoption'],14,true),
('service','دليل الحسابات','Chart of Accounts','تصميم دليل حسابات مرن لنشاطك.','Custom chart of accounts.','operations',ARRAY['chart-of-accounts'],15,true),
('service','الرواتب والأجور','Payroll','إعداد الرواتب والاستحقاقات النظامية والتأمينات.','Salaries, statutory entitlements & GOSI.','operations',ARRAY['payroll'],16,true),
('service','المخزون والأصول','Inventory & Assets','جرد ومتابعة المخزون والأصول الثابتة.','Inventory & fixed assets tracking.','operations',ARRAY['inventory-assets'],17,true),
('service','التدفقات النقدية','Cash Flow','إدارة السيولة وتخطيط النقدية.','Liquidity & cash planning.','reporting',ARRAY['cash-flow'],18,true),
('service','الفاتورة الإلكترونية','E-Invoicing','تأهيل زاتكا للفوترة الإلكترونية.','ZATCA e-invoicing readiness.','tax-zakat',ARRAY['e-invoicing'],19,true),
('service','أتمتة Excel','Excel Automation','نماذج Excel احترافية بالماكرو.','Advanced Excel & VBA models.','consulting',ARRAY['excel-automation'],20,true),
('service','التدريب المحاسبي','Accounting Training','تدريب فرق الحسابات على أفضل الممارسات.','Team training on best practices.','consulting',ARRAY['accounting-training'],21,true),
('service','تصميم المواقع','Website Design','مواقع احترافية للمكاتب والمتاجر الإلكترونية.','Sites for offices & e-commerce.','consulting',ARRAY['website-design'],22,true),
('service','ترشيح البرامج المحاسبية','Accounting Software Advisory','ترشيح أفضل برنامج محاسبي (أودو، دفتره، قيود…) حسب نشاطك وحجم أعمالك.','Pick the best software (Odoo, Daftra, Qoyod…) for your activity & scale.','consulting',ARRAY['accounting-software-advisory'],23,true),
('service','تصميم وتطوير تطبيقات الهاتف','Mobile App Design & Development','تطبيقات بواجهات مدروسة وتجربة استخدام بسيطة.','Mobile apps with thoughtful interfaces and simple user journeys.','consulting',ARRAY['mobile-app-design'],24,true),
('service','إنشاء وتصميم المتاجر الإلكترونية','E-commerce Store Design & Development','متاجر لعرض المنتجات والشراء وإدارة الطلبات بوضوح.','Online stores for clear product browsing, purchasing, and order management.','consulting',ARRAY['ecommerce-design'],25,true),
('service','المراجعة الداخلية','Internal Audit','مراجعة العمليات وضبط المخاطر.','Process audit & risk control.','operations',ARRAY['internal-audit'],26,true)
) AS v(type,title_ar,title_en,description_ar,description_en,category_slug,tags,sort_order,is_published)
WHERE NOT EXISTS (SELECT 1 FROM public.library_items WHERE type='service');
