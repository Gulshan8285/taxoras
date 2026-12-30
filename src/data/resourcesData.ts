import { ResourceArticle } from "@/types";
import { mujheGstHero } from "./mujheGstHero";

export const allResources: ResourceArticle[] = [mujheGstHero,
  {
    "id": "gst-reg-guide",
    "slug": "gst-registration-india-documents-process",
    "title": "GST Registration in India: Documents, Eligibility & Process Guide",
    "category": "GST Guides",
    "summary": "A detailed roadmap to GST registration for Indian businesses. Learn statutory turnover thresholds, entity-wise document checklists, and common application pitfalls.",
    "readTime": "6 min read",
    "lastReviewed": "October 2026",
    "author": "Compliance Research Desk",
    "officialSource": {
      "title": "Goods and Services Tax Portal",
      "url": "https://www.gst.gov.in"
    },
    "tableOfContents": [
      {
        "id": "who-needs-gst",
        "title": "1. Who Needs Mandatory GST Registration?"
      },
      {
        "id": "turnover-limits",
        "title": "2. Statutory Turnover Thresholds"
      },
      {
        "id": "documents-checklist",
        "title": "3. Required Documents by Entity Type"
      },
      {
        "id": "step-by-step",
        "title": "4. Step-by-Step Portal Filing Process"
      },
      {
        "id": "common-rejections",
        "title": "5. Why Applications Get Rejected"
      },
      {
        "id": "faqs",
        "title": "6. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "who-needs-gst",
        "title": "1. Who Needs Mandatory GST Registration?",
        "paragraphs": [
          "The Goods and Services Tax (GST) is India's comprehensive indirect tax levied on the supply of goods and services. While many businesses register upon crossing revenue thresholds, certain commercial activities mandate registration irrespective of annual turnover.",
          "Mandatory registration applies to businesses making inter-state taxable supplies, casual taxable persons, non-resident taxable persons, businesses liable under Reverse Charge Mechanism (RCM), and individuals selling goods through e-commerce operator platforms like Amazon or Flipkart."
        ],
        "callout": {
          "type": "important",
          "text": "If you supply goods across state borders (inter-state), GST registration is mandatory before the first consignment moves, regardless of whether your revenue is ₹1,000 or ₹10 Lakhs."
        }
      },
      {
        "id": "turnover-limits",
        "title": "2. Statutory Turnover Thresholds",
        "paragraphs": [
          "For intra-state suppliers (supplying within the same state), the law provides clear turnover exemptions to protect small enterprises from compliance burdens:",
          "Goods Suppliers: In general category states, businesses whose aggregate annual turnover is up to ₹40 Lakhs are exempt from mandatory GST registration.",
          "Service Providers: The threshold for service providers (consultants, IT agencies, designers) is ₹20 Lakhs per financial year.",
          "Special Category States: In states like Manipur, Mizoram, Nagaland, and Tripura, the threshold limit is ₹10 Lakhs for services and ₹20 Lakhs for goods."
        ]
      },
      {
        "id": "documents-checklist",
        "title": "3. Required Documents by Entity Type",
        "paragraphs": [
          "Preparing clean, readable documentation in prescribed PDF and JPEG sizes is the key to prompt approval without officer queries (Form GST REG-03):"
        ],
        "bulletPoints": [
          "Sole Proprietorship: PAN card and Aadhaar of the owner, passport photo, electricity bill or property tax receipt for business address, NOC / rent agreement if rented, and cancelled cheque.",
          "Partnership Firm / LLP: Firm PAN, partnership deed / LLP agreement, certificate of registration, partner KYC (PAN & Aadhaar), authorized signatory authorization letter, and premise ownership proofs.",
          "Private Limited Company: Company PAN, Certificate of Incorporation, Memorandum & Articles of Association (MOA/AOA), Board Resolution appointing authorized signatory, and Director KYC documents."
        ]
      },
      {
        "id": "step-by-step",
        "title": "4. Step-by-Step Portal Filing Process",
        "paragraphs": [
          "1. Generate Temporary Reference Number (TRN): Visit gst.gov.in, enter basic entity PAN, mobile, and email to receive OTPs and generate your 15-digit TRN.",
          "2. Complete Part-B of Form GST REG-01: Log in with TRN to input trade name, constitution, business activities, top 5 HSN/SAC codes, and upload address proofs.",
          "3. Aadhaar Authentication: Choose OTP-based Aadhaar authentication for the primary authorized signatory. This significantly speeds up approval and avoids site inspection in standard cases.",
          "4. Application Reference Number (ARN): Upon submission, an ARN is issued to track approval status."
        ]
      },
      {
        "id": "common-rejections",
        "title": "5. Why Applications Get Rejected",
        "paragraphs": [
          "The most common cause of rejection is illegible electricity bills where the consumer number, address, or landlord name is unreadable. Another common issue is mismatch between trade name on rent agreement and PAN card. Ensuring these match before submission saves weeks of delay."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How long does it take to obtain a GST registration certificate in India?",
        "answer": "With Aadhaar OTP biometric authentication, approval is typically granted by the GST portal within 3 to 7 working days. If the department raises a clarification query (Form GST REG-03), an additional 7 working days apply after submitting the response."
      },
      {
        "question": "Is an electricity bill mandatory for GST registration at a home or rented address?",
        "answer": "Yes, a recent electricity bill (less than 2 months old), water bill, or municipal property tax receipt is mandatory to verify the premises address. If rented, a notarized rent agreement and Landlord No Objection Certificate (NOC) are also required."
      },
      {
        "question": "Can I register for GST without having a commercial office?",
        "answer": "Yes. You can register your GST using your residential premises or a shared/virtual office, provided you submit a valid electricity bill, owner NOC, and identity KYC documents."
      },
      {
        "question": "How can I quickly reach out to Taxoras to file my GST registration today?",
        "answer": "You can reach Taxoras immediately via WhatsApp at +91 88103 81949 or submit an online enquiry. Our dedicated compliance team reviews your documents, validates constitution details, and submits your GST REG-01 application within 2 to 4 hours."
      }
    ]
  },
  {
    "id": "gstr-1-vs-3b-guide",
    "slug": "understanding-gstr-1-and-gstr-3b",
    "title": "Understanding GSTR-1 and GSTR-3B: Differences, Deadlines & Reconciliations",
    "category": "GST Guides",
    "summary": "Demystifying monthly GST return compliance. Understand why GSTR-1 is your sales declaration, GSTR-3B is your summary tax payment return, and how GSTR-2B ties them together.",
    "readTime": "5 min read",
    "lastReviewed": "October 2026",
    "author": "Indirect Tax Team",
    "officialSource": {
      "title": "GST Return Filing Modules",
      "url": "https://www.gst.gov.in"
    },
    "tableOfContents": [
      {
        "id": "the-two-pillars",
        "title": "1. The Two Pillars of GST Compliance"
      },
      {
        "id": "gstr1-breakdown",
        "title": "2. What is GSTR-1?"
      },
      {
        "id": "gstr3b-breakdown",
        "title": "3. What is GSTR-3B?"
      },
      {
        "id": "gstr2b-link",
        "title": "4. The Crucial Role of GSTR-2B"
      },
      {
        "id": "penalties-late-fees",
        "title": "5. Late Fees & Interest Calculation"
      },
      {
        "id": "faqs",
        "title": "6. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "the-two-pillars",
        "title": "1. The Two Pillars of GST Compliance",
        "paragraphs": [
          "Every regular GST-registered taxpayer in India is required to interact with two primary returns each month: GSTR-1 and GSTR-3B. Conflating these two returns is one of the most common mistakes made by new entrepreneurs.",
          "In simple terms: GSTR-1 tells the government what you sold, while GSTR-3B calculates your net tax payable and facilitates the actual tax payment."
        ]
      },
      {
        "id": "gstr1-breakdown",
        "title": "2. What is GSTR-1?",
        "paragraphs": [
          "GSTR-1 is a detailed statement of all outward supplies (sales) made during the tax period. It includes:",
          "- B2B Invoices: Invoices issued to registered businesses with their GSTIN, HSN codes, and itemized tax rates.",
          "- B2C Large Invoices: Inter-state sales to unregistered consumers exceeding ₹2.5 Lakhs (or revised limits).",
          "- B2C Small Invoices: Consolidated intra-state and inter-state sales to consumers.",
          "- Credit and Debit Notes issued during the month.",
          "Due Date: Monthly filers must submit GSTR-1 by the 11th of the following month. QRMP filers submit quarterly by the 13th."
        ]
      },
      {
        "id": "gstr3b-breakdown",
        "title": "3. What is GSTR-3B?",
        "paragraphs": [
          "GSTR-3B is a monthly self-declaration summary return. Unlike GSTR-1, you do not upload invoice-level details here. Instead, you declare total taxable sales, eligible Input Tax Credit (ITC), reverse charge liability, and pay net tax dues.",
          "Due Date: Typically the 20th of the following month for monthly filers (or 22nd/24th depending on state for QRMP taxpayers)."
        ]
      },
      {
        "id": "gstr2b-link",
        "title": "4. The Crucial Role of GSTR-2B",
        "paragraphs": [
          "GSTR-2B is an auto-generated, static Input Tax Credit (ITC) statement generated on the 14th of every month. It reflects all purchase invoices uploaded by your suppliers in their respective GSTR-1 returns.",
          "Under Rule 36(4), you cannot claim ITC in your GSTR-3B unless that invoice appears in your official GSTR-2B. Reconciling your purchase book against GSTR-2B before filing GSTR-3B is therefore non-negotiable."
        ],
        "callout": {
          "type": "warning",
          "text": "Claiming ITC not reflected in GSTR-2B results in automated GST DRC-01B notices requiring immediate payment of tax plus 18% interest."
        }
      },
      {
        "id": "penalties-late-fees",
        "title": "5. Late Fees & Interest Calculation",
        "paragraphs": [
          "Delay in filing GSTR-3B attracts a daily statutory late fee (₹50/day for tax liability returns, ₹20/day for NIL returns, subject to statutory maximum caps). Additionally, any unpaid tax liability incurs interest at 18% per annum under Section 50 of the CGST Act."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the key difference between GSTR-1 and GSTR-3B?",
        "answer": "GSTR-1 is your monthly sales declaration where invoice-level outward supplies are reported (due by the 11th). GSTR-3B is your monthly summary tax payment return where output liability is settled against available GSTR-2B Input Tax Credit and cash ledger (due by the 20th)."
      },
      {
        "question": "What happens if sales in GSTR-1 do not match tax paid in GSTR-3B?",
        "answer": "Under Rule 88C of CGST Rules, if outward tax liability reported in GSTR-1 exceeds GSTR-3B by more than the tolerance threshold, the GST portal generates an automated DRC-01B notice. You must either pay the differential tax with interest or file an explanation within 7 days, failing which subsequent GSTR-1 filings are blocked."
      },
      {
        "question": "What is the late fee for missing the GSTR-3B filing due date?",
        "answer": "Late fee is ₹50 per day (₹25 CGST + ₹25 SGST) for regular returns with tax liability, capped based on annual turnover. For Nil returns, the late fee is ₹20 per day (₹10 CGST + ₹10 SGST). Interest at 18% per annum also applies on net cash liability under Section 50."
      },
      {
        "question": "How can I quickly reach out to Taxoras for monthly GST return filing and GSTR-2B reconciliation?",
        "answer": "Message Taxoras on WhatsApp at +91 88103 81949. Our compliance accountants perform complete invoice-level GSTR-2B purchase matching, compute net tax, and file both GSTR-1 and GSTR-3B well in advance of statutory deadlines."
      }
    ]
  },
  {
    "id": "what-is-tds-guide",
    "slug": "what-is-tds-and-when-does-it-apply",
    "title": "What is TDS and When Does It Apply? A Practical Guide for Indian Businesses",
    "category": "TDS and Taxation",
    "summary": "A comprehensive primer on Tax Deducted at Source (TDS). Learn key sections (194C, 194J, 194I), deposit cutoffs, challan ITNS 281, and TRACES compliance.",
    "readTime": "5 min read",
    "lastReviewed": "October 2026",
    "author": "Direct Tax Advisory",
    "officialSource": {
      "title": "TRACES - TDS CPC Portal",
      "url": "https://www.tdscpc.gov.in"
    },
    "tableOfContents": [
      {
        "id": "concept",
        "title": "1. What is Tax Deducted at Source?"
      },
      {
        "id": "key-sections",
        "title": "2. Key Business TDS Sections"
      },
      {
        "id": "deposit-schedule",
        "title": "3. Payment Deadlines & Challan 281"
      },
      {
        "id": "penalties",
        "title": "4. Consequences of Non-Deduction or Non-Payment"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "concept",
        "title": "1. What is Tax Deducted at Source?",
        "paragraphs": [
          "Tax Deducted at Source (TDS) is a mechanism introduced by the Income Tax Department to collect tax directly at the origin of income. When a payer makes certain payments (like professional fees, rent, or contractor payments) exceeding statutory thresholds, they must deduct a prescribed percentage and deposit it with the Central Government on behalf of the recipient.",
          "The recipient can claim this credit against their annual income tax liability through Form 26AS."
        ]
      },
      {
        "id": "key-sections",
        "title": "2. Key Business TDS Sections",
        "paragraphs": [
          "Businesses operating in India routinely encounter these four critical sections:",
          "- Section 194C (Contractors & Sub-contractors): 1% deduction for payments to individual/HUF contractors, 2% for corporate contractors. Threshold: Single bill >₹30,000 or aggregate >₹1,00,000 annually.",
          "- Section 194J (Professional / Technical Fees): 10% for professional services (legal, medical, architectural, accounting); 2% for technical fees and call center operators. Threshold: >₹30,000 annually.",
          "- Section 194I (Rent): 10% on land, building, or furniture rent (>₹2,40,000 annually); 2% on plant and machinery hire.",
          "- Section 194H (Commission & Brokerage): 5% on commission payments exceeding ₹15,000 annually."
        ]
      },
      {
        "id": "deposit-schedule",
        "title": "3. Payment Deadlines & Challan 281",
        "paragraphs": [
          "All TDS deducted in a calendar month must be deposited by the 7th of the following month (e.g., tax deducted on July 20th must be deposited by August 7th). An exception is made for March deductions, which can be deposited up to April 30th.",
          "Deposits are made using Challan ITNS 281 on the official Income Tax e-filing portal (e-Pay Tax)."
        ]
      },
      {
        "id": "penalties",
        "title": "4. Consequences of Non-Deduction or Non-Payment",
        "paragraphs": [
          "1. Interest Liability: Failure to deduct attracts 1% interest per month from the date deductible. Failure to deposit after deduction attracts 1.5% interest per month under Section 201(1A).",
          "2. Expense Disallowance: Under Section 40(a)(ia), 30% of the expenditure paid to a resident is disallowed as a business deduction in your income tax calculation if TDS was not deducted or paid, directly increasing your taxable business profit."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What are the most common TDS sections applicable to businesses and freelancers?",
        "answer": "The most common sections are Section 194C (contractor and advertising payments at 1% or 2%), Section 194J (professional and technical fees at 2% or 10%), Section 194I (rent on property at 10% or equipment at 2%), and Section 194H (commission or brokerage at 5%)."
      },
      {
        "question": "What is the monthly deadline for depositing TDS to the government?",
        "answer": "TDS deducted during any calendar month must be deposited to the government account via Challan ITNS 281 by the 7th of the subsequent month (except for March deductions, which are due by April 30th)."
      },
      {
        "question": "What is the penalty for delayed quarterly TDS return filing (Form 24Q / 26Q)?",
        "answer": "Late filing attracts a mandatory statutory fee of ₹200 per day under Section 234E until the return is submitted, up to the total TDS deducted. Additionally, assessing officers can levy a penalty of ₹10,000 to ₹1,00,000 under Section 271H."
      },
      {
        "question": "How can I reach out to Taxoras for TAN registration, TDS computation, and quarterly filing?",
        "answer": "Reach out directly via WhatsApp at +91 88103 81949 or call +91 88103 81949. Taxoras handles TAN setup, monthly TDS payment challans, quarterly 24Q/26Q return filing, and TRACES Form 16/16A generation seamlessly."
      }
    ]
  },
  {
    "id": "itr-preparation-guide",
    "slug": "how-to-prepare-for-income-tax-return-filing",
    "title": "How to Prepare for Income Tax Return (ITR) Filing: Step-by-Step Checklist",
    "category": "Income Tax",
    "summary": "Get your finances in order before the July 31st and October 31st tax deadlines. How to read Form 26AS and AIS, choose between Old and New regimes, and avoid scrutiny notices.",
    "readTime": "6 min read",
    "lastReviewed": "October 2026",
    "author": "Tax Advisory Group",
    "officialSource": {
      "title": "Income Tax Department e-Filing",
      "url": "https://www.incometax.gov.in"
    },
    "tableOfContents": [
      {
        "id": "key-documents",
        "title": "1. Essential Documents Checklist"
      },
      {
        "id": "ais-importance",
        "title": "2. Why the Annual Information Statement (AIS) Matters"
      },
      {
        "id": "old-vs-new",
        "title": "3. Old vs New Tax Regime Decision"
      },
      {
        "id": "presumptive-tax",
        "title": "4. Section 44AD / 44ADA for Small Businesses"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "key-documents",
        "title": "1. Essential Documents Checklist",
        "paragraphs": [
          "Preparing for your annual return filing begins with gathering core financial trails:",
          "- Form 16 / 16A certificates issued by employers and deductors.",
          "- Complete bank statements for all savings, current, and overdraft accounts held during the financial year.",
          "- Capital gains statements from your stockbroker (Zerodha, Groww, etc.) and mutual fund RTAs.",
          "- Interest certificates from banks for Fixed Deposits and savings accounts."
        ]
      },
      {
        "id": "ais-importance",
        "title": "2. Why the Annual Information Statement (AIS) Matters",
        "paragraphs": [
          "Today, the Income Tax Department tracks virtually every financial transaction through the AIS and Taxpayer Information Summary (TIS). Stock purchases, high-value credit card payments, dividend credits, mutual fund sales, and property purchases are automatically logged.",
          "Before submitting any return, your draft income figures must be reconciled against the AIS to ensure zero omissions."
        ]
      },
      {
        "id": "old-vs-new",
        "title": "3. Old vs New Tax Regime Decision",
        "paragraphs": [
          "Under Section 115BAC, the New Tax Regime is the default regime in India, offering lower progressive tax slab rates but removing most deductions (80C, 80D, HRA, home loan interest on self-occupied property).",
          "If you have substantial eligible deductions exceeding ₹3.75 - ₹4 Lakhs, the Old Regime may still yield lower tax. A mathematical comparison should always be computed prior to filing."
        ]
      },
      {
        "id": "presumptive-tax",
        "title": "4. Section 44AD / 44ADA for Small Businesses",
        "paragraphs": [
          "For small proprietary traders and professionals, the presumptive taxation scheme provides major relief:",
          "- Section 44AD: Allows eligible businesses with turnover up to ₹2 Crores (₹3 Crores with >=95% digital receipts) to declare 6% (digital) or 8% (cash) of turnover as taxable profit without audit.",
          "- Section 44ADA: Allows professionals (IT, consultants, doctors, lawyers) with gross receipts up to ₹50 Lakhs (₹75 Lakhs with digital receipts) to declare 50% of receipts as profit."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the Annual Information Statement (AIS) and why is it critical for ITR filing?",
        "answer": "AIS is an official record generated by the Income Tax Department showing interest earnings, dividends, stock and mutual fund transactions, and foreign remittances. Filing an ITR that doesn't match AIS data triggers automated defective return notices under Section 139(9)."
      },
      {
        "question": "Which ITR form is appropriate for small business owners and freelancers?",
        "answer": "Small businesses and professionals opting for presumptive taxation under Section 44AD (up to ₹3 Cr turnover) or Section 44ADA (up to ₹75 Lakhs receipts) can file simplified Form ITR-4. Those maintaining books or subject to tax audits must file Form ITR-3."
      },
      {
        "question": "What is the last date to file Income Tax Returns for non-audit entities?",
        "answer": "The statutory due date is July 31st following the end of the financial year. Belated or revised returns can be filed until December 31st with mandatory late filing fees under Section 234F."
      },
      {
        "question": "How quickly can Taxoras file my Income Tax Return?",
        "answer": "Contact Taxoras on WhatsApp at +91 88103 81949. Simply send your PAN and bank statements; our tax professionals reconcile AIS/26AS, maximize eligible deductions under the new vs old regime, and prepare your ITR within 24 to 48 hours."
      }
    ]
  },
  {
    "id": "bank-rec-guide",
    "slug": "bank-reconciliation-explained-small-businesses",
    "title": "Bank Reconciliation Explained: Why Small Businesses Need Monthly BRS",
    "category": "Bookkeeping and Accounting",
    "summary": "Why the balance in your accounting books rarely equals your actual bank statement balance, and how a monthly Bank Reconciliation Statement protects your cash flow.",
    "readTime": "4 min read",
    "lastReviewed": "October 2026",
    "author": "Audit & Bookkeeping Practice",
    "tableOfContents": [
      {
        "id": "what-is-brs",
        "title": "1. What is a Bank Reconciliation Statement?"
      },
      {
        "id": "common-causes",
        "title": "2. Common Causes of Discrepancies"
      },
      {
        "id": "risks-neglect",
        "title": "3. The Hidden Dangers of Skipping Reconciliation"
      },
      {
        "id": "best-practices",
        "title": "4. Recommended Monthly Routine"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "what-is-brs",
        "title": "1. What is a Bank Reconciliation Statement?",
        "paragraphs": [
          "A Bank Reconciliation Statement (BRS) compares the closing bank balance recorded in your accounting software (Tally Prime or Zoho Books) against the official statement issued by your bank on the same date, accounting for every single rupee of timing difference or unposted entry.",
          "Worked Example: Suppose your Tally bank ledger shows ₹4,85,000 on 31 March, while your HDFC Current Account statement shows ₹5,12,400. A proper BRS reveals that a vendor cheque of ₹38,000 issued on 29 March hasn't cleared yet (+₹38,000), Razorpay settled ₹9,800 net after deducting ₹200 MDR fee + ₹36 GST (-₹236 unrecorded), and the bank auto-debited ₹10,364 for an equipment EMI not yet posted in books. Once adjusted, both balances match to the exact paise."
        ]
      },
      {
        "id": "common-causes",
        "title": "2. Common Causes of Discrepancies",
        "paragraphs": [
          "Variances almost always come from three practical buckets in Indian businesses:",
          "- Timing differences: Cheques issued to suppliers that haven't cleared yet, or customer cheques deposited on the 30th that credit on the 2nd of next month.",
          "- Unrecorded bank & gateway debits: Automated ECS/NACH loan EMIs, SMS/cheque-book charges, IMPS/NEFT fees, foreign currency conversion markups, and payment gateway deductions (Razorpay, Cashfree, Paytm, Stripe).",
          "- Direct customer transfers without narration: UPI or NEFT inflows showing only a random UTR number, which pile up inside 'Suspense Account' unless matched with sales invoices every week."
        ]
      },
      {
        "id": "risks-neglect",
        "title": "3. The Hidden Dangers of Skipping Monthly Reconciliation",
        "paragraphs": [
          "Leaving bank reconciliation until year-end creates expensive operational and tax problems: bounced cheques due to overstated book balances, unclaimed 18% GST input credit on bank and payment-gateway fee invoices, and unexplained credit entries that an Income Tax Assessing Officer can treat as unexplained cash credits under Section 68.",
          "It also delays bank CC/OD loan renewals because credit managers immediately flag books with large unadjusted suspense balances."
        ]
      },
      {
        "id": "best-practices",
        "title": "4. Recommended Monthly Routine (First 5 Working Days)",
        "paragraphs": [
          "Download both PDF and Excel/CSV statements for every business current account, OD account, and corporate credit card on the 1st of each month. Reconcile by the 5th working day, pass adjustment vouchers for interest/bank charges/MDR fees, download the bank's GST tax invoice to claim eligible ITC in GSTR-2B, and lock the month before preparing GSTR-1."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why is monthly Bank Reconciliation (BRS) essential for small businesses?",
        "answer": "Monthly BRS catches bank charges, uncredited customer payments, payment gateway MDR deductions, and duplicate vendor payouts early. It keeps your ledgers audit-ready and prevents cash-flow shocks."
      },
      {
        "question": "How does skipping bank reconciliation create GST and Income Tax issues?",
        "answer": "Unreconciled bank lines cause mismatches between sales recorded in books vs GSTR-1, leave payment gateway GST invoices unclaimed, and create unexplained bank credits that can attract scrutiny under Section 68 of the Income Tax Act."
      },
      {
        "question": "How should payment gateway payouts (Razorpay, Cashfree, Stripe) be reconciled in BRS?",
        "answer": "Never book only the net bank settlement as sales. Record the full gross invoice value against the customer, book the gateway MDR + 18% GST fee separately from the monthly settlement report, and clear the net amount against the bank credit."
      },
      {
        "question": "What should I do with unidentified UPI or NEFT deposits in my bank statement?",
        "answer": "Park them temporarily in a clearing ledger and match them against customer order IDs or bank UTR references within 7 days—never leave unidentified receipts sitting in a Suspense Account at 31 March."
      },
      {
        "question": "How much does Taxoras charge for monthly Bank Reconciliation (BRS)?",
        "answer": "Taxoras offers monthly Bank Reconciliation and cloud bookkeeping starting at ₹999/month. Share your bank statement PDF/Excel via WhatsApp (+91 88103 81949) or your encrypted folder for 24–48 hour turnaround."
      }
    ]
  },
  {
    "id": "debtors-creditors-guide",
    "slug": "debtors-and-creditors-practical-guide",
    "title": "Debtors and Creditors Reconciliation: A Practical Guide for Cash Flow",
    "category": "Small Business Finance",
    "summary": "Master trade receivables and payables. How periodic ledger statement matching prevents customer disputes, recovers trapped cash, and ensures MSME compliance.",
    "readTime": "5 min read",
    "lastReviewed": "October 2026",
    "author": "Commercial Accounting Team",
    "tableOfContents": [
      {
        "id": "importance",
        "title": "1. Why Party Ledger Reconciliations Matter"
      },
      {
        "id": "anatomy-dispute",
        "title": "2. Anatomy of a Vendor/Customer Variance"
      },
      {
        "id": "msme-rule",
        "title": "3. The Section 43B(h) MSME 45-Day Payment Mandate"
      },
      {
        "id": "action-steps",
        "title": "4. Implementing a Quarterly Confirmation Process"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "importance",
        "title": "1. Why Party Ledger Reconciliations Matter",
        "paragraphs": [
          "For any trading, manufacturing, or B2B agency business, working capital lives inside trade receivables (debtors) and trade payables (creditors). If your books show Customer A owes ₹5,00,000, while Customer A's ledger shows ₹3,50,000, chasing payment six months later almost always ends in written-off bad debts or damaged relationships.",
          "Worked Example: A wholesale distributor billed ₹10,00,000 + 18% GST (₹11,80,000) to a corporate buyer. The buyer deducted 2% TDS under Section 194C (₹20,000) and raised a ₹15,000 debit note for transit-damaged cartons, paying ₹11,45,000 net. Without quarterly ledger matching, the seller's books falsely show ₹35,000 overdue for months—and the seller misses claiming the ₹20,000 TDS credit in Form 26AS."
        ]
      },
      {
        "id": "anatomy-dispute",
        "title": "2. Anatomy of a Vendor/Customer Variance",
        "paragraphs": [
          "Most party ledger mismatches stem from five recurring triggers: (1) unrecorded debit/credit notes for short supplies or rate differences, (2) customer TDS deductions (Sections 194C/194J/194Q) not booked against the invoice, (3) cash discounts settled informally on phone calls, (4) GST credit notes not matched with GSTR-2B, and (5) invoices entered under the wrong branch GSTIN."
        ]
      },
      {
        "id": "msme-rule",
        "title": "3. The Section 43B(h) MSME 45-Day Payment Mandate",
        "paragraphs": [
          "Under Section 43B(h) of the Income Tax Act, any sum payable to a registered Micro or Small Enterprise (holding a valid Udyam registration certificate in manufacturing or services—note that purely wholesale/retail traders are excluded for this specific tax disallowance) must be paid within the written credit period (capped at 45 days), or within 15 days where no written agreement exists.",
          "If an overdue ₹6,00,000 Micro supplier bill sits unpaid on 31 March, that entire ₹6,00,000 expense is disallowed in that financial year—adding ₹1,80,000+ in extra income tax at the 30% slab until paid in the following year."
        ],
        "callout": {
          "type": "important",
          "text": "Collect every supplier's Udyam certificate during vendor onboarding and run an MSME aging report in February so zero Micro/Small invoices cross 45 days on 31 March."
        }
      },
      {
        "id": "action-steps",
        "title": "4. Implementing a Quarterly Confirmation Process",
        "paragraphs": [
          "Export party-wise aging buckets (0–30, 31–45, 46–90, and 90+ days) at the end of every quarter. Email signed ledger confirmation PDFs to your top 20 debtors and creditors, verify GST Rule 37 (180-day vendor payment rule for ITC reversal), and pass credit/debit note adjustments before the 30 November statutory GST amendment cutoff."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is Section 43B(h) and what is the strict 45-day payment rule?",
        "answer": "Section 43B(h) mandates that payments to registered Micro and Small enterprises must be settled within the agreed written credit period (maximum 45 days) or within 15 days without a written agreement. Overdue amounts unpaid on 31 March are disallowed as expenses in that year and allowed only in the year of actual payment."
      },
      {
        "question": "What is the GST 180-day vendor payment rule under Section 16(2) and Rule 37?",
        "answer": "If you claim Input Tax Credit on a supplier invoice but fail to pay the supplier's invoice value plus GST within 180 days from the invoice date, you must reverse the proportionate ITC along with interest in GSTR-3B (re-claimable once paid)."
      },
      {
        "question": "Does Section 43B(h) apply to Medium enterprises or purely trading vendors?",
        "answer": "No. Section 43B(h) applies specifically to registered Micro and Small manufacturing and service enterprises under the MSMED Act—it does not apply to Medium enterprises or unregistered vendors."
      },
      {
        "question": "How often should Indian businesses send balance confirmation letters to parties?",
        "answer": "High-volume trading businesses should review top debtor/creditor aging monthly and send formal balance confirmation statements at the end of September and March so disputes never pile up at audit time."
      },
      {
        "question": "How does Taxoras help businesses manage debtors, creditors, and MSME 43B(h) compliance?",
        "answer": "Connect with Taxoras on WhatsApp at +91 88103 81949 (plans from ₹999/month). We build monthly aging dashboards, reconcile customer TDS against Form 26AS, and flag overdue Micro/Small supplier bills before year-end."
      }
    ]
  },
  {
    "id": "balance-sheet-guide",
    "slug": "what-is-a-balance-sheet-guide",
    "title": "What is a Balance Sheet? Reading Financial Statements for Indian MSMEs",
    "category": "Small Business Finance",
    "summary": "Learn how to read and interpret your company's balance sheet and profit & loss statement. Understand assets, liabilities, working capital, and key solvency ratios.",
    "readTime": "5 min read",
    "lastReviewed": "October 2026",
    "author": "Financial Advisory Desk",
    "tableOfContents": [
      {
        "id": "definition",
        "title": "1. The Anatomy of a Balance Sheet"
      },
      {
        "id": "pnl-vs-bs",
        "title": "2. Profit & Loss vs Balance Sheet"
      },
      {
        "id": "key-ratios",
        "title": "3. Three Ratios Every Business Owner Must Track"
      },
      {
        "id": "bank-lending",
        "title": "4. What Bankers Look For"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "definition",
        "title": "1. The Anatomy of a Balance Sheet",
        "paragraphs": [
          "A Balance Sheet is a dated financial photograph (in India, normally drawn on 31 March) showing everything your business owns (Assets), everything it owes to outsiders (Liabilities), and the residual net worth belonging to the owners (Capital / Equity).",
          "Every properly prepared Balance Sheet obeys one unbreakable rule: Total Assets = Total Liabilities + Owner's Equity. If even ₹1 is out of balance, there is a posting or opening-balance error in the Trial Balance."
        ]
      },
      {
        "id": "pnl-vs-bs",
        "title": "2. Profit & Loss vs Balance Sheet (With Worked MSME Example)",
        "paragraphs": [
          "Think of the Profit & Loss (P&L) statement as a 12-month movie (1 April to 31 March) measuring revenue minus expenses, while the Balance Sheet is the cumulative scorecard built over every year since launch.",
          "Worked Example: Suppose an Indian trading proprietorship holds ₹6,00,000 in closing stock, ₹4,00,000 in customer receivables, ₹2,00,000 in current account cash (Total Current Assets = ₹12,00,000), and ₹5,00,000 in laptops/machinery (Fixed Assets) — Total Assets = ₹17,00,000. Against this, it owes ₹7,50,000 to suppliers and GST payable (Current Liabilities) plus ₹2,50,000 business term loan. Its Owner's Net Worth (Equity) = ₹7,00,000, and its Current Ratio = ₹12,00,000 ÷ ₹7,50,000 = 1.60 (well above bank lending benchmarks)."
        ]
      },
      {
        "id": "key-ratios",
        "title": "3. Three Ratios Every Business Owner Must Track",
        "paragraphs": [
          "- Current Ratio (Current Assets ÷ Current Liabilities): Indian banks typically look for 1.33 or higher before sanctioning Cash Credit (CC) or Overdraft (OD) working capital limits.",
          "- Debt-Equity Ratio (Total Borrowings ÷ Tangible Net Worth): Keeping this under 2:1 signals healthy solvency and lower default risk.",
          "- Debtor Days (Receivables ÷ Annual Credit Sales × 365): Shows how fast customers actually pay; rising debtor days alongside healthy P&L profit warns of an upcoming cash crunch."
        ]
      },
      {
        "id": "bank-lending",
        "title": "4. What Bankers & NBFC Credit Managers Check First",
        "paragraphs": [
          "Before approving MSME Mudra loans, machinery loans, or CC/OD limits, credit underwriters cross-verify three documents side by side: (1) turnover in your Balance Sheet/P&L vs 12 months of filed GSTR-3B returns, (2) bank statement credit summations vs declared sales, and (3) Debt Service Coverage Ratio (DSCR >= 1.50). Clean depreciation schedules under Section 32 and reconciled GST/TDS ledgers accelerate loan approvals significantly."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the basic equation behind every Balance Sheet?",
        "answer": "Assets = Liabilities + Owner's Equity. It presents the cumulative financial position of a business on a specific date (typically 31 March in India), balancing owned resources against external borrowings and owner capital."
      },
      {
        "question": "What Current Ratio do Indian banks look for when sanctioning OD/CC limits?",
        "answer": "Most commercial banks and NBFCs prefer a minimum Current Ratio of 1.33:1, confirming that short-term current assets comfortably cover short-term liabilities."
      },
      {
        "question": "Do small proprietors filing under Section 44AD still need a Balance Sheet for bank loans?",
        "answer": "While Section 44AD reduces statutory bookkeeping requirements for income tax filing, almost all Indian banks require a properly compiled Balance Sheet, P&L statement, and projected CMA data before sanctioning business loans above ₹5–₹10 lakh."
      },
      {
        "question": "Why do banks reject Balance Sheets that don't match GSTR-3B turnover?",
        "answer": "Lenders cross-check declared sales in your financial statements directly against your GST portal summary. Unexplained differences between P&L turnover and GSTR-1/3B turnover raise red flags regarding unreported sales or accounting errors."
      },
      {
        "question": "How can I get Taxoras to compile my Balance Sheet and P&L for bank financing?",
        "answer": "Contact Taxoras on WhatsApp at +91 88103 81949 (starting at ₹2,499). We compile reconciled Balance Sheets, P&L accounts, fixed-asset depreciation schedules, and CMA loan packs (statutory CA certification coordinated via independent practicing CAs where mandated)."
      }
    ]
  },
  {
    "id": "udyam-guide",
    "slug": "udyam-registration-eligibility-checklist",
    "title": "Udyam Registration: Eligibility, Information Required & Benefits",
    "category": "MSME and Udyam",
    "summary": "Everything you need to know about getting your MSME Udyam certificate. Official eligibility rules, priority lending benefits, and government fee facts.",
    "readTime": "4 min read",
    "lastReviewed": "October 2026",
    "author": "Business Registration Desk",
    "officialSource": {
      "title": "Ministry of MSME Udyam Portal",
      "url": "https://udyamregistration.gov.in"
    },
    "tableOfContents": [
      {
        "id": "udyam-intro",
        "title": "1. What is Udyam Registration?"
      },
      {
        "id": "brackets",
        "title": "2. Micro, Small & Medium Classifications"
      },
      {
        "id": "key-benefits",
        "title": "3. Prime Benefits of Udyam Certification"
      },
      {
        "id": "free-gov-fee",
        "title": "4. Beware of Fake Government Fees"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "udyam-intro",
        "title": "1. What is Udyam Registration?",
        "paragraphs": [
          "Udyam Registration is the official permanent digital MSME identity issued by the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India via udyamregistration.gov.in. It completely replaced the older Udyog Aadhaar Memorandum (UAM) and EM-II registrations and is directly linked with your PAN, GSTIN, and Income Tax data.",
          "Worked Example: A software freelance agency with ₹4 lakh in laptops (plant & machinery) and ₹65 lakh annual turnover registers under Udyam using 5-digit NIC code 62011 (Writing, modifying, testing of computer programs). It automatically qualifies as a Micro Enterprise—unlocking 50% trademark fee rebates (₹4,500 instead of ₹9,000) and Section 43B(h) 45-day payment protection from corporate clients."
        ]
      },
      {
        "id": "brackets",
        "title": "2. Composite Micro, Small & Medium Classification Limits",
        "paragraphs": [
          "Classification uses composite criteria of Investment in Plant & Machinery/Equipment (WDV as per ITR) AND Annual Net Turnover (excluding exports):",
          "- Micro Enterprise: Investment up to ₹2.5 Crore AND Turnover up to ₹10 Crore (upgraded under Union Budget 2025 MSME revisions effective April 2025; verify live portal brackets on udyamregistration.gov.in).",
          "- Small Enterprise: Investment up to ₹25 Crore AND Turnover up to ₹100 Crore.",
          "- Medium Enterprise: Investment up to ₹125 Crore AND Turnover up to ₹500 Crore."
        ]
      },
      {
        "id": "key-benefits",
        "title": "3. Prime Benefits of Udyam Certification",
        "paragraphs": [
          "- Priority Sector Lending & CGTMSE: Collateral-free credit guarantees and 1%–1.5% lower interest rates on business loans.",
          "- 45-Day Delayed Payment Shield: Statutory legal recourse via MSME Samadhaan plus buyer income-tax disallowance pressure under Section 43B(h).",
          "- Government Tender Privileges (GeM & PSU Tenders): Exemption from Earnest Money Deposit (EMD) and purchase preferences.",
          "- Intellectual Property & ISO Subsidies: 50% discount on official Indian Trademark and Patent filing fees."
        ]
      },
      {
        "id": "free-gov-fee",
        "title": "4. Beware of Fake Government Fees & Wrong NIC Codes",
        "paragraphs": [
          "The official Government of India portal udyamregistration.gov.in charges ₹0 government registration fee. Never pay ₹2,500–₹4,999 to look-alike private websites pretending to be official government portals.",
          "Also pay close attention to your 5-digit NIC (National Industrial Classification) codes—selecting 'Retail Trading' instead of 'Manufacturing' or 'Services' accidentally disqualifies your unit from Section 43B(h) 45-day payment protection and several state subsidies."
        ],
        "callout": {
          "type": "tip",
          "text": "Taxoras charges a transparent ₹399 consultancy fee for Aadhaar/PAN verification, accurate 5-digit NIC activity mapping, and portal submission—with ₹0 government portal fee clearly disclosed upfront."
        }
      }
    ],
    "faqs": [
      {
        "question": "Does the government charge any fee for Udyam registration?",
        "answer": "No. Registration on the official portal udyamregistration.gov.in is 100% free (₹0 government fee). Optional professional assistance from Taxoras (₹399) covers accurate 5-digit NIC code selection, PAN/GST verification, and certificate download."
      },
      {
        "question": "What documents are required to apply for an Udyam Certificate?",
        "answer": "Only the Aadhaar number of the proprietor/managing partner/authorized director (linked to an active mobile for OTP), PAN of the entity, business bank account IFSC/number, and exact primary business activity details. No paper uploads are required."
      },
      {
        "question": "Can wholesale or retail traders apply for Udyam Registration?",
        "answer": "Yes. Wholesale and retail traders are permitted to register on Udyam specifically for Priority Sector Lending (bank loan) benefits, though their eligibility for certain manufacturing/service-only schemes differs."
      },
      {
        "question": "Does an Udyam Registration Certificate ever expire or need renewal?",
        "answer": "No. Your 19-character Udyam Registration Number (URN) is permanent for life. Investment and turnover figures auto-update annually via CBDT/GSTN integration, though you should manually update bank account, address, or new NIC activities if your business expands."
      },
      {
        "question": "How quickly can Taxoras help issue my official Udyam MSME certificate?",
        "answer": "Message Taxoras on WhatsApp at +91 88103 81949 (₹399 assisted fee, ₹0 govt fee). Once Aadhaar OTP is confirmed, most Udyam certificates are verified and delivered within 24 hours."
      }
    ]
  },
  {
    "id": "daily-bookkeeping-guide",
    "slug": "why-daily-bookkeeping-matters",
    "title": "Why Daily Bookkeeping Matters: Avoiding End-of-Year Financial Chaos",
    "category": "Bookkeeping and Accounting",
    "summary": "Why scrambling for bills in March costs businesses thousands of rupees in lost deductions and penalty fees. How disciplined bookkeeping protects profitability.",
    "readTime": "4 min read",
    "lastReviewed": "October 2026",
    "author": "Accounting Operations Desk",
    "tableOfContents": [
      {
        "id": "the-march-panic",
        "title": "1. The March Panic Phenomenon"
      },
      {
        "id": "benefits-regularity",
        "title": "2. Five Advantages of Ongoing Accounting"
      },
      {
        "id": "digital-flow",
        "title": "3. Creating a Simple Digital Invoice Protocol"
      },
      {
        "id": "faqs",
        "title": "4. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "the-march-panic",
        "title": "1. The March Panic Phenomenon (And What It Actually Costs You)",
        "paragraphs": [
          "Every February and March, thousands of Indian founders scramble through WhatsApp chats, email folders, and glove compartments hunting for missing supplier tax invoices and bank receipts. By then, legitimate expense proofs are lost forever—meaning you pay 30% income tax on inflated paper profits.",
          "Worked Example: If a small digital agency misplaces just ₹18,000/month in legitimate cloud hosting, travel, and subcontractor bills across the year (₹2,16,000 total), that oversight directly increases taxable income by ₹2,16,000—costing ₹64,800+ in avoidable income tax plus up to ₹38,880 in lost 18% GST Input Tax Credit."
        ]
      },
      {
        "id": "benefits-regularity",
        "title": "2. Five Concrete Advantages of Weekly/Monthly Bookkeeping",
        "paragraphs": [
          "1. 100% Claimed Expenses & ITC: Every eligible vendor bill is posted and cross-checked against GSTR-2B before the 18th of every month.",
          "2. Faster Customer Collections: Weekly receivable tracking highlights slow-paying clients at Day 35 instead of Day 120.",
          "3. Zero Advance Tax Surprises: Quarterly P&L visibility lets you pay accurate Advance Tax on 15 June, 15 Sept, 15 Dec, and 15 March—avoiding 1%/month interest under Sections 234B and 234C.",
          "4. Stress-Free Statutory Filings: Monthly GSTR-1/3B and quarterly TDS 24Q/26Q turn into routine 10-minute approvals.",
          "5. Instant Loan & Investor Readiness: Clean monthly Balance Sheets and Trial Balances let you apply for bank CC/OD limits anytime without waiting 4 weeks for year-end cleanups."
        ]
      },
      {
        "id": "digital-flow",
        "title": "3. Building a 10-Minute Weekly Digital Invoice Routine",
        "paragraphs": [
          "You don't need bulky paper box-files. Create one dedicated business email (e.g., bills@yourcompany.in) and one shared encrypted cloud folder split into four sub-folders: Sales, Purchases, Bank Statements, and Challans. Drop every PDF bill there every Friday—your online accountant posts vouchers into Tally Prime or Zoho Books every week and delivers a clean monthly P&L by the 7th."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Why should a business maintain ongoing bookkeeping instead of doing it once a year?",
        "answer": "Ongoing weekly or monthly bookkeeping captures every deductible expense, matches GSTR-2B credits in real time, prevents Section 234B/234C advance-tax interest, and eliminates March filing panic."
      },
      {
        "question": "Is daily bookkeeping mandatory under Indian Income Tax law (Section 44AA)?",
        "answer": "Yes—under Section 44AA, specified professionals (legal, medical, engineering, IT/technical consultancy) and businesses exceeding statutory income/turnover limits (₹2.5 lakh profit or ₹25 lakh turnover for individuals/HUFs in regular books) are legally required to maintain proper books of account."
      },
      {
        "question": "Can I manage bookkeeping with Taxoras if I don't have an in-house accountant?",
        "answer": "Yes. Taxoras functions as your remote accounting desk. Share your sales bills, purchase invoices, and bank statements into your isolated encrypted folder, and we maintain Tally Prime or Zoho Books cleanly every month."
      },
      {
        "question": "Should I pick Tally Prime or Zoho Books for my small business?",
        "answer": "Choose Tally Prime if you manage complex multi-godown physical inventory or traditional wholesale billing; choose Zoho Books if you run a service agency, SaaS startup, or remote team needing live cloud dashboards and automated bank feeds."
      },
      {
        "question": "How much does monthly cloud bookkeeping cost at Taxoras?",
        "answer": "Taxoras 2027 monthly bookkeeping retainers start at ₹999/month (including ledger posting, bank reconciliation, and monthly P&L summaries). Reach us on WhatsApp at +91 88103 81949 to get started."
      }
    ]
  },
  {
    "id": "common-mistakes-guide",
    "slug": "common-accounting-record-keeping-mistakes",
    "title": "10 Common Accounting & Tax Record-Keeping Mistakes Small Businesses Make",
    "category": "Compliance Calendar",
    "summary": "A practical audit checklist highlighting the top 10 recording errors—from mixing personal expenses with business accounts to missing TDS cutoffs.",
    "readTime": "6 min read",
    "lastReviewed": "October 2026",
    "author": "Taxoras Compliance Research Desk",
    "tableOfContents": [
      {
        "id": "top-mistakes",
        "title": "1. The Top 10 Compliance Blunders"
      },
      {
        "id": "corrective-actions",
        "title": "2. Quarterly Diagnostic Checklist to Safeguard Your Business"
      },
      {
        "id": "faqs",
        "title": "3. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "top-mistakes",
        "title": "1. The Top 10 Compliance Blunders (And Exact Statutory Consequences)",
        "paragraphs": [
          "1. Mingling Personal and Business Funds: Paying family groceries, school fees, or vacations out of your business current account distorts true profit and triggers Section 37(1) disallowances during scrutiny.",
          "2. Claiming ITC Without GSTR-2B Verification: Claiming credits from paper bills that aren't reflected in GSTR-2B violates Section 16(2)(aa) and triggers automated Form DRC-01C mismatch notices.",
          "3. Missing the 7th-of-Month TDS Deposit Cutoff: Late TDS deposit attracts 1.5% interest per month (or part of a month) under Section 201(1A), and failure to deduct/deposit before ITR due date causes a 30% expense disallowance under Section 40(a)(ia).",
          "4. Booking Capital Assets as Routine Expenses: Recording laptops, AC units, or factory machinery as 'Office Repairs' instead of capitalizing them and claiming Section 32 depreciation invites tax additions.",
          "5. Ignoring Negative Cash-in-Hand Balances: A negative cash book on any single date proves cash receipts were omitted—an instant red flag in any tax audit.",
          "6. Leaving Bank & Payment Gateway Accounts Unreconciled: Lets MDR deductions, duplicate charges, and unidentified UPI credits pile up in Suspense Accounts.",
          "7. Missing the 45-Day MSME Payment Rule (Section 43B(h)): Leaves Micro/Small supplier bills unpaid past 31 March, adding the full unpaid amount straight back to taxable income.",
          "8. Skipping Nil GST Returns on Dormant GSTINs: Even with ₹0 sales, skipping monthly returns racks up ₹20/day late fees (plus eventual suo-motu GSTIN cancellation).",
          "9. Ignoring AIS & TIS Before Filing ITR: Missing FD interest, dividends, or mutual fund redemptions visible in AIS triggers automated Section 143(1) demand intimations.",
          "10. Non-Compliant Tax Invoices: Issuing invoices without mandatory 4-digit/6-digit HSN codes, sequential numbering, or buyer GSTIN blocks your B2B customer's Input Tax Credit."
        ]
      },
      {
        "id": "corrective-actions",
        "title": "2. Quarterly Diagnostic Checklist to Safeguard Your Business",
        "paragraphs": [
          "Run a 15-minute review at the end of every quarter (June, September, December, March): confirm zero negative cash/bank balances, verify GSTR-1 vs GSTR-3B vs books turnover matches to the rupee, check Form 26AS & AIS for incoming customer TDS, verify all Challan 281 deposits were filed on time in Form 24Q/26Q, and clear any Micro/Small vendor invoice nearing 40 days."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can a proprietor claim GST Input Tax Credit on personal car maintenance or staff food?",
        "answer": "No. Section 17(5) of the CGST Act explicitly blocks ITC on personal consumption, passenger motor vehicles (with specific transport/training exceptions), and food, beverages, or club memberships. Claiming blocked credit attracts recovery with 18% p.a. interest and penalties."
      },
      {
        "question": "For how many years must Indian businesses preserve accounting books and tax invoices?",
        "answer": "Under Section 36 of the CGST Act, registered taxpayers must retain books and invoices for 72 months (6 years) from the due date of the Annual Return for that year—and under Income Tax rules, keeping digital archives for at least 8 assessment years is best practice."
      },
      {
        "question": "What is the penalty for paying a single business expense above ₹10,000 in cash?",
        "answer": "Under Section 40A(3) of the Income Tax Act, any single-day cash payment exceeding ₹10,000 (₹35,000 for goods-carriage transporters) to one person is 100% disallowed as a business deduction. Always pay vendors via NEFT, RTGS, IMPS, UPI, or account-payee cheque."
      },
      {
        "question": "What happens if my books turnover doesn't match my GSTR-1 and GSTR-3B totals?",
        "answer": "GSTN and CBDT share data directly. Unexplained revenue gaps between ITR, Form 26AS/AIS, and GSTR-3B routinely trigger ASMT-10 GST scrutiny notices and Income Tax insight-portal queries."
      },
      {
        "question": "How can I get a quick compliance health check for my business from Taxoras?",
        "answer": "Message Taxoras on WhatsApp at +91 88103 81949 or email contact@taxoras.online. We run a structured diagnostic check across your GST, TDS, bank BRS, and books before statutory deadlines."
      }
    ]
  },
  {
    "id": "eway-bill-rules-guide",
    "slug": "eway-bill-rules-thresholds-vehicle-breakdown-guide",
    "title": "E-Way Bill Rules & Thresholds: Complete Multi-State Transport & Validity Guide (2026)",
    "category": "GST Guides",
    "summary": "Master electronic way bill statutory requirements under Rule 138 of CGST Rules. Understand ₹50,000 consignment thresholds, distance-based validity, Part-B vehicle updates, and penalty mitigation under Section 129.",
    "readTime": "8 min read",
    "lastReviewed": "October 2026",
    "author": "Logistics & Indirect Tax Desk",
    "officialSource": {
      "title": "National E-Way Bill Portal (NIC)",
      "url": "https://ewaybillgst.gov.in"
    },
    "tableOfContents": [
      {
        "id": "what-is-eway-bill",
        "title": "1. What is an E-Way Bill & When is it Mandatory?"
      },
      {
        "id": "statutory-thresholds",
        "title": "2. State-Wise & Consignment Threshold Limits"
      },
      {
        "id": "part-a-vs-part-b",
        "title": "3. Generating Part-A vs Part-B (Transporter Details)"
      },
      {
        "id": "validity-breakdown",
        "title": "4. Distance-Based Validity & Vehicle Breakdown Rules"
      },
      {
        "id": "penalties-section-129",
        "title": "5. Interception, Detentions & Penalties under Section 129"
      },
      {
        "id": "faqs",
        "title": "6. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "what-is-eway-bill",
        "title": "1. What is an E-Way Bill & When is it Mandatory?",
        "paragraphs": [
          "An Electronic Way Bill (E-Way Bill) is a mandatory digital document generated on ewaybillgst.gov.in for the movement of goods in a vehicle whose consignment value exceeds ₹50,000 (whether for supply, returns, or job-work).",
          "Under Rule 138 of the CGST Rules, every registered person who causes movement of taxable goods must generate the E-Way Bill before consignment dispatch. Movement without a valid E-Way Bill allows tax authorities to intercept, seize, and penalize both the vehicle and consignments."
        ],
        "callout": {
          "type": "important",
          "text": "For inter-state transport of handicraft goods or goods sent for job work, E-Way Bill generation is mandatory regardless of consignment value, even if the value is under ₹50,000."
        }
      },
      {
        "id": "statutory-thresholds",
        "title": "2. State-Wise & Consignment Threshold Limits",
        "paragraphs": [
          "While inter-state movement uniformly mandates an E-Way Bill for consignments exceeding ₹50,000, several state governments have raised intra-state (within state) thresholds to reduce compliance friction for local retail:",
          "Delhi: Intra-state threshold is ₹1,00,000 (all goods except tobacco and pan masala).",
          "Maharashtra: Intra-state threshold is ₹1,00,000 for standard commodities.",
          "West Bengal: Intra-state threshold is ₹1,00,000.",
          "Gujarat: Intra-state threshold is ₹50,000 across specified taxable commodities."
        ],
        "bulletPoints": [
          "Consignment Value calculation includes Central Tax, State Tax, Integrated Tax, and Cess, but excludes exempt supply value.",
          "Multiple small consignments in a single conveyance: Transporters must carry a Consolidated E-Way Bill (Form GST EWB-02) if total aggregated value exceeds ₹50,000."
        ]
      },
      {
        "id": "part-a-vs-part-b",
        "title": "3. Generating Part-A vs Part-B (Transporter Details)",
        "paragraphs": [
          "An E-Way Bill consists of two distinct components that must be fully reconciled:",
          "Part-A: Contains recipient GSTIN, dispatch address, delivery PIN code, invoice number, HSN code, and taxable value. Entering Part-A generates a 12-digit E-Way Bill Number (EBN).",
          "Part-B: Contains transporter ID, vehicle registration number (e.g. DL-01-AB-1234), or railway/airway receipt number. An E-Way Bill is NOT legally valid for transit until Part-B is filled."
        ],
        "callout": {
          "type": "warning",
          "text": "Moving goods with only Part-A filled is legally treated as transport without an E-Way Bill, attracting full detention under Section 129."
        }
      },
      {
        "id": "validity-breakdown",
        "title": "4. Distance-Based Validity & Vehicle Breakdown Rules",
        "paragraphs": [
          "E-Way Bill validity is strictly tied to transit distance computed by the portal based on postal PIN codes:",
          "Regular Cargo: 1 day validity for every 200 kilometers (or part thereof).",
          "Over Dimensional Cargo (ODC): 1 day validity for every 20 kilometers (or part thereof).",
          "Vehicle Breakdown Protocol: If a transport vehicle breaks down or suffers accident in transit, the transporter or supplier must update Part-B with the new vehicle registration number before resuming transit. The E-Way Bill validity can also be extended within 8 hours before or 8 hours after expiry on the portal."
        ]
      },
      {
        "id": "penalties-section-129",
        "title": "5. Interception, Detentions & Penalties under Section 129",
        "paragraphs": [
          "Under Section 129 of the CGST Act (amended), transporting goods without a valid E-Way Bill or with expired validity attracts severe statutory penalties:",
          "Where owner comes forward: Penalty is equal to 200% of the applicable tax payable on the intercepted goods.",
          "For exempt goods: Penalty is equal to 2% of the value of goods or ₹25,000, whichever is lower.",
          "Where owner does not come forward: Penalty equals 50% of the value of goods or 200% of tax payable, whichever is higher."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can an expired E-Way Bill be extended while the truck is in transit?",
        "answer": "Yes. The law allows validity extension within 8 hours before or up to 8 hours after the exact expiry timestamp. The transporter must log into ewaybillgst.gov.in, select 'Extend Validity', input current location, reason for delay (e.g., breakdown, traffic blockage), and remaining distance."
      },
      {
        "question": "What happens if there is a minor spelling mistake in the vehicle number on the E-Way Bill?",
        "answer": "As per CBIC Circular No. 64/38/2018-GST, minor errors like a 1 or 2 digit clerical mistake in the vehicle number attract a nominal token penalty of ₹500 CGST + ₹500 SGST under Section 125, rather than full detention and 200% penalty under Section 129."
      },
      {
        "question": "Is an E-Way Bill mandatory if goods are transported by rail, air, or sea?",
        "answer": "Yes. While Part-B allows entry of railway receipt (RR) number, airway bill (AWB), or bill of lading instead of vehicle number, the E-Way Bill must be generated prior to goods handover or before delivery release."
      },
      {
        "question": "How can I quickly reach out to Taxoras for urgent E-Way Bill setup, bulk API integration, or detention notice release?",
        "answer": "You can connect immediately with the Taxoras emergency compliance desk via WhatsApp at +91 88103 81949 or call +91 88103 81949. Our specialists assist with instant portal generation, Part-B updating, drafting Section 129 objection representations (Form GST MOV-07), and securing expedited vehicle release."
      }
    ]
  },
  {
    "id": "gstr-9-annual-return-guide",
    "slug": "gstr-9-annual-return-filing-rules-reconciliation-guide",
    "title": "File GSTR-9, GSTR-9A & GSTR-9C Online: Status & Limits (2026)",
    "category": "GST Guides",
    "summary": "Can you file GSTR-9A in 2026? GSTR-9A is replaced by Annual GSTR-4 for Composition dealers, while Regular taxpayers file GSTR-9 (>₹2 Cr) & GSTR-9C (>₹5 Cr). Check steps, late fee caps & RET00009 error fix.",
    "readTime": "10 min read",
    "lastReviewed": "October 2026",
    "author": "Direct & Indirect Tax Audit Desk",
    "officialSource": {
      "title": "GSTN Annual Return Portal",
      "url": "https://www.gst.gov.in"
    },
    "tableOfContents": [
      {
        "id": "who-must-file-gstr9",
        "title": "1. Who is Mandated to File GSTR-9 & GSTR-9C?"
      },
      {
        "id": "table8a-reconciliation",
        "title": "2. Table 8A vs GSTR-2B ITC Reconciliation"
      },
      {
        "id": "drc03-differential-tax",
        "title": "3. Voluntary Tax Payment via Form DRC-03"
      },
      {
        "id": "statutory-deadlines-late-fees",
        "title": "4. Statutory Deadlines & Reduced Late Fee Caps"
      },
      {
        "id": "faqs",
        "title": "5. Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "who-must-file-gstr9",
        "title": "1. Who is Mandated to File GSTR-9, GSTR-9A & GSTR-9C?",
        "paragraphs": [
          "Form GSTR-9 is an annual return filed once for each financial year by all registered regular taxpayers. It consolidates monthly declarations made in GSTR-1 and GSTR-3B.",
          "GSTR-9A Applicability Update: Form GSTR-9A was previously prescribed for Composition Scheme dealers (FY 2017-18 & 2018-19 only), and has been discontinued from FY 2019-20 onwards — replaced by annual Form GSTR-4.",
          "Exemptions by Turnover: Regular taxpayers whose aggregate annual turnover is up to ₹2 Crore are exempt from mandatory filing of GSTR-9. Taxpayers with aggregate turnover above ₹5 Crore must file both GSTR-9 and a self-certified reconciliation statement in Form GSTR-9C."
        ]
      },
      {
        "id": "table8a-reconciliation",
        "title": "2. Table 8A vs GSTR-2B ITC Reconciliation",
        "paragraphs": [
          "Table 8 of GSTR-9 compares total Input Tax Credit availed in GSTR-3B with figures auto-populated from vendor GSTR-1 filings in Table 8A. Any unexplained negative variance indicates excess ITC claimed, which must either be reversed or paid with Section 50 interest."
        ]
      },
      {
        "id": "drc03-differential-tax",
        "title": "3. Voluntary Tax Payment via Form DRC-03",
        "paragraphs": [
          "If annual reconciliation uncovers unpaid outward tax or ineligible ITC claimed, taxpayers can voluntarily pay the shortfall with interest through Form DRC-03 under the 'Annual Return' cause of payment before submitting GSTR-9, avoiding penal proceedings under Section 73 or 74."
        ]
      },
      {
        "id": "statutory-deadlines-late-fees",
        "title": "4. Deadlines, Late Fee Caps & Fixing RET00009 Error",
        "paragraphs": [
          "The statutory deadline for filing Form GSTR-9 and GSTR-9C is 31st December following the close of the financial year (while Composition taxpayers file Annual Form GSTR-4 by 30th June in place of discontinued GSTR-9A).",
          "Under rationalized rules, for taxpayers with turnover up to ₹5 Crore, late fee is capped at ₹50 per day (₹25 CGST + ₹25 SGST) subject to a maximum of 0.04% of turnover (0.02% CGST + 0.02% SGST).",
          "How to Fix RET00009 Error in GSTR-9: Portal error RET00009 ('Return already under process') happens when Compute Liabilities or JSON upload is still queued on GSTN servers. Do not click submit repeatedly; wait 24 hours, verify status under Services > Returns > Track Return Status in an incognito window, and raise a GST Self-Service Portal ticket with timestamp screenshot if stuck beyond 48 hours."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I claim new Input Tax Credit in Form GSTR-9 that was missed in monthly GSTR-3B?",
        "answer": "No. Form GSTR-9 is strictly a consolidation return. No new Input Tax Credit can be claimed directly in GSTR-9. Unclaimed ITC could only be availed up to 30th November following the end of the financial year in monthly GSTR-3B returns."
      },
      {
        "question": "Can Form GSTR-9 be revised once submitted on the GST portal?",
        "answer": "No. There is no provision under the CGST Act to file a revised Form GSTR-9 once filed. All tables, sales figures, and ITC reconciliations must be thoroughly verified before final digital signature or EVC verification."
      },
      {
        "question": "How can I quickly consult Taxoras to audit and file my GSTR-9 & GSTR-9C before 31st December?",
        "answer": "Connect with Taxoras on WhatsApp at +91 88103 81949 or submit an enquiry online. Our audit team reconciles your complete 12 months of GSTR-1, GSTR-3B, GSTR-2B, and audited books of accounts, identifying variances and preparing schedule-compliant filings in 48 hours."
      }
    ]
  }
];

export function getResourceBySlug(slug: string): ResourceArticle | undefined {
  return allResources.find((r) => r.slug === slug);
}

export function getResourcesByCategory(category: string): ResourceArticle[] {
  return allResources.filter((r) => r.category === category);
}
