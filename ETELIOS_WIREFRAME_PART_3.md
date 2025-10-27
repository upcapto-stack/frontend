# ETELIOS HRMS/ERP WIREFRAME GUIDE - PART 3
## Customer 360°, Prescription Management, ERP & Financial Modules

---

## 10. Customer 360° View

### 10.1 Customer 360° Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                    CUSTOMER 360° VIEW                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Customer: Rahul Sharma (CUST-001) | 🥇 Gold Tier          │
│ [← Back] [Edit] [📞 Call] [💬 WhatsApp] [📧 Email] [More ▼]│
│                                                             │
│ ┌─── Customer Summary ────┐ ┌─── Quick Actions ──────────┐  │
│ │                         │ │                            │  │
│ │ [Customer Photo]        │ │ [👁️ Book Eye Test]        │  │
│ │                         │ │ [🛒 New Order]             │  │
│ │ Phone: +91-9876543210   │ │ [💳 Add to Wallet]         │  │
│ │ Email: rahul@email.com  │ │ [🎁 Send Offer]            │  │
│ │ DOB: 15/03/1985 (39y)   │ │ [📋 View History]          │  │
│ │ Anniversary: 12/12/2010 │ │ [⚠️ Report Issue]          │  │
│ │                         │ │                            │  │
│ │ Member Since: Jan 2020  │ │ [👨‍👩‍👧‍👦 Family Account]       │  │
│ │ Last Visit: 2 days ago  │ │ [🔔 Set Reminder]          │  │
│ │ Total Orders: 12        │ │ [📊 View Analytics]        │  │
│ │ Lifetime Value: ₹85,600 │ │                            │  │
│ │                         │ │                            │  │
│ └─────────────────────────┘ └────────────────────────────┘  │
│                                                             │
│ ┌─── Loyalty & Wallet ────────────────────────────────────┐ │
│ │                                                         │ │
│ │ 🏆 Gold Tier | Points: 2,450 | Wallet: ₹1,200         │ │
│ │                                                         │ │
│ │ Points Earned: 3,890    Points Redeemed: 1,440         │ │
│ │ Points Expiring: 230 (in 45 days)                      │ │
│ │                                                         │ │
│ │ Wallet Transactions:                                    │ │
│ │ • +₹500 (Cashback) - 5 days ago                       │ │
│ │ • -₹300 (Order payment) - 1 week ago                   │ │
│ │ • +₹1,000 (Refund) - 2 weeks ago                      │ │
│ │                                                         │ │
│ │ [💰 Add Money] [🎁 Redeem Points] [📊 View Transactions]│ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Tabs Navigation ─────────────────────────────────────┐ │
│ │ [👁️ Prescriptions] [🛒 Orders] [💬 Communications]     │ │
│ │ [🎫 Tickets] [👨‍👩‍👧‍👦 Family] [📊 Analytics] [📋 Notes] │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Recent Prescriptions ────────────────────────────────┐ │
│ │                                                         │ │
│ │ 📋 Prescription #RX-2024-156 (Current)                 │ │
│ │ Date: 10/10/2024 | Dr. Amit Patel | Type: Spectacle    │ │
│ │ Right: SPH -2.5, CYL -0.5, AXIS 90°                   │ │
│ │ Left: SPH -2.0, CYL -0.75, AXIS 85°                   │ │
│ │ Add: +1.0 | Valid until: 10/10/2025                   │ │
│ │ [👓 Create Order] [📄 View Details] [📧 Email Copy]    │ │
│ │                                                         │ │
│ │ 📋 Previous: RX-2023-089 (Expired)                     │ │
│ │ Date: 15/08/2023 | Similar power | Used for Order #789│ │
│ │ [📊 Compare] [📄 View Details]                         │ │
│ │                                                         │ │
│ │ Next Eye Test Due: 10/04/2025 (6 months)              │ │
│ │ [📅 Schedule Appointment] [🔔 Set Reminder]            │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Recent Orders ───────────────────────────────────────┐ │
│ │                                                         │ │
│ │ 🛒 Order #ORD-2024-1234 - ₹15,600 (Delivered)         │ │
│ │ Date: 08/10/2024 | Items: Ray-Ban Aviator, Anti-glare │ │
│ │ Payment: Card | Delivery: Home | Rating: ⭐⭐⭐⭐⭐     │ │
│ │ [📦 Track] [📄 Invoice] [🔄 Return] [⭐ Review]        │ │
│ │                                                         │ │
│ │ 🛒 Order #ORD-2024-0987 - ₹8,900 (Completed)          │ │
│ │ Date: 15/07/2024 | Items: Contact Lenses (6 month)    │ │
│ │ [📄 View Details] [🔄 Reorder]                         │ │
│ │                                                         │ │
│ │ [📊 View All Orders] [📈 Order Analytics]               │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Communication Timeline ──────────────────────────────┐ │
│ │                                                         │ │
│ │ 📱 WhatsApp: "Order delivered" - 2 days ago ✓✓        │ │
│ │ 📧 Email: "Eye test reminder" - 1 week ago (Opened)    │ │
│ │ 📞 Call: "Follow-up call" - 2 weeks ago (3 min)       │ │
│ │ 📱 SMS: "Offer: 20% off lenses" - 1 month ago         │ │
│ │                                                         │ │
│ │ [💬 Send Message] [📞 Schedule Call] [📧 Send Email]   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 10.2 Customer Analytics Tab
```
┌─────────────────────────────────────────────────────────────┐
│                 CUSTOMER ANALYTICS                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Customer: Rahul Sharma | Period: Last 12 Months            │
│                                                             │
│ ┌─── Key Metrics ─────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ 💰 Customer Lifetime Value: ₹85,600                    │ │
│ │ 📊 Engagement Score: 8.5/10 (Highly Engaged)          │ │
│ │ 🛒 Average Order Value: ₹12,400                        │ │
│ │ 📅 Purchase Frequency: Every 4.2 months               │ │
│ │ 🔄 Return Rate: 2.1% (Excellent)                       │ │
│ │ ⭐ Satisfaction Score: 4.8/5.0                         │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Purchase Behavior ───────────────────────────────────┐ │
│ │                                                         │ │
│ │ Preferred Categories:                                   │ │
│ │ • Spectacle Frames (60%) - Premium brands preferred    │ │
│ │ • Contact Lenses (25%) - Monthly disposables          │ │
│ │ • Accessories (15%) - Cases, cleaning solutions       │ │
│ │                                                         │ │
│ │ Brand Preferences:                                      │ │
│ │ 🥇 Ray-Ban (4 purchases) 🥈 Oakley (2) 🥉 Prada (2)  │ │
│ │                                                         │ │
│ │ Price Sensitivity: Low (Premium buyer)                  │ │
│ │ Discount Usage: 25% of orders use coupons             │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Purchase Timeline ───────────────────────────────────┐ │
│ │                                                         │ │
│ │ [Line Chart showing purchase amounts over time]         │ │
│ │                                                         │ │
│ │ ₹20K ┤                                                  │ │
│ │ ₹15K ┤     ●                           ●               │ │
│ │ ₹10K ┤ ●       ●       ●       ●               ●       │ │
│ │ ₹5K  ┤           ●               ●                     │ │
│ │ ₹0   └─────────────────────────────────────────────────  │ │
│ │      Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec   │ │
│ │                                                         │ │
│ │ Trend: Increasing purchase value (+15% YoY)            │ │
│ │ Seasonality: Higher purchases in Oct-Dec               │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Communication Effectiveness ─────────────────────────┐ │
│ │                                                         │ │
│ │ Channel Preferences:                                    │ │
│ │ 📱 WhatsApp: 95% open rate, 45% response rate         │ │
│ │ 📧 Email: 78% open rate, 25% click rate               │ │
│ │ 📞 Phone: 85% answer rate, 60% conversion             │ │
│ │ 📱 SMS: 99% delivery, 15% click rate                   │ │
│ │                                                         │ │
│ │ Best Contact Time: 6-8 PM on weekdays                  │ │
│ │ Response Time: Average 2.5 hours                       │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Predictive Insights ─────────────────────────────────┐ │
│ │                                                         │ │
│ │ 🔮 Next Purchase Prediction: 85% likely in next 30 days│ │
│ │ 🎯 Recommended Products: Contact lens refill           │ │
│ │ 💡 Churn Risk: Low (5% probability)                    │ │
│ │ 📈 Upsell Opportunity: Premium lens coatings           │ │
│ │ 🎁 Best Offer Type: Bundle deals (historical 65% CTR)  │ │
│ │                                                         │ │
│ │ Recommended Actions:                                    │ │
│ │ • Send contact lens refill reminder                    │ │
│ │ • Offer premium coating upgrade                        │ │
│ │ • Schedule annual eye test                             │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [📊 Export Report] [📧 Email Analytics] [🔔 Set Alerts]   │
└─────────────────────────────────────────────────────────────┘
```

---

## 11. Family Management

### 11.1 Family Account Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                   FAMILY ACCOUNT                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Family: Sharma Family (FAM-001) | Head: Rahul Sharma       │
│ [← Back] [Edit Family] [Add Member] [Family Plan] [More ▼] │
│                                                             │
│ ┌─── Family Overview ─────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Family ID: FAM-001                                      │ │
│ │ Created: 15/03/2020                                     │ │
│ │ Total Members: 4                                        │ │
│ │ Active Members: 4                                       │ │
│ │ Combined Loyalty Points: 4,890                          │ │
│ │ Combined Wallet Balance: ₹2,400                         │ │
│ │ Family Tier: Gold (based on combined activity)         │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Family Members ──────────────────────────────────────┐ │
│ │                                                         │ │
│ │ 👨 Rahul Sharma (Head) - CUST-001                      │ │
│ │    Age: 39 | Phone: +91-9876543210                     │ │
│ │    Points: 2,450 | Wallet: ₹1,200                      │ │
│ │    Last Visit: 2 days ago | Orders: 12                 │ │
│ │    [👁️ View Profile] [🛒 Recent Orders] [📞 Contact]   │ │
│ │                                                         │ │
│ │ 👩 Priya Sharma (Spouse) - CUST-002                    │ │
│ │    Age: 36 | Phone: +91-9876543220                     │ │
│ │    Points: 1,890 | Wallet: ₹800                        │ │
│ │    Last Visit: 1 week ago | Orders: 8                  │ │
│ │    [👁️ View Profile] [🛒 Recent Orders] [📞 Contact]   │ │
│ │                                                         │ │
│ │ 👧 Ananya Sharma (Daughter) - CUST-003                 │ │
│ │    Age: 12 | Phone: N/A (Minor)                        │ │
│ │    Points: 450 | Wallet: ₹300                          │ │
│ │    Last Visit: 1 month ago | Orders: 3                 │ │
│ │    Guardian: Rahul Sharma                               │ │
│ │    [👁️ View Profile] [🛒 Recent Orders]                │ │
│ │                                                         │ │
│ │ 👦 Arjun Sharma (Son) - CUST-004                       │ │
│ │    Age: 8 | Phone: N/A (Minor)                         │ │
│ │    Points: 100 | Wallet: ₹100                          │ │
│ │    Last Visit: 2 months ago | Orders: 1                │ │
│ │    Guardian: Priya Sharma                               │ │
│ │    [👁️ View Profile] [🛒 Recent Orders]                │ │
│ │                                                         │ │
│ │ [➕ Add Family Member] [📊 Family Analytics]            │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Family Benefits & Plans ─────────────────────────────┐ │
│ │                                                         │ │
│ │ 🎁 Active Family Benefits:                              │ │
│ │ • 15% additional discount on family orders             │ │
│ │ • Shared loyalty points pool                           │ │
│ │ • Free annual eye checkup for all members             │ │
│ │ • Priority appointment booking                         │ │
│ │ • Family health insurance discount                     │ │
│ │                                                         │ │
│ │ 📋 Subscription Plans:                                  │ │
│ │ • Family Eye Care Plan: Active (₹5,000/year)          │ │
│ │   Coverage: 4 members | Benefits: Free checkups       │ │
│ │   Expires: 15/03/2025 | Auto-renewal: Enabled         │ │
│ │                                                         │ │
│ │ [💳 Upgrade Plan] [⚙️ Manage Benefits] [📄 View T&C]   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Recent Family Activity ──────────────────────────────┐ │
│ │                                                         │ │
│ │ • Rahul: Ordered Ray-Ban Aviator - ₹15,600 (2 days)   │ │
│ │ • Priya: Eye checkup completed (1 week ago)            │ │
│ │ • Family: Shared 500 loyalty points (2 weeks ago)      │ │
│ │ • Ananya: Contact lens trial scheduled (1 month ago)   │ │
│ │ • Family: Plan renewed for 2024-25 (2 months ago)      │ │
│ │                                                         │ │
│ │ [📊 View Full Activity] [📧 Activity Digest]           │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Family Reminders & Alerts ───────────────────────────┐ │
│ │                                                         │ │
│ │ 🔔 Upcoming Reminders:                                  │ │
│ │ • Ananya's annual eye test due (Next month)            │ │
│ │ • Arjun's first prescription review (2 months)         │ │
│ │ • Family plan renewal reminder (5 months)              │ │
│ │                                                         │ │
│ │ ⚠️ Health Alerts:                                       │ │
│ │ • Rahul: Contact lens refill due this week             │ │
│ │ • Priya: Prescription expires in 3 months              │ │
│ │                                                         │ │
│ │ [🔔 Set Custom Reminders] [⚙️ Notification Settings]   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- family_id: String (auto-generated)
- head_customer_id: ObjectId (required)
- family_name: String
- created_at: Date
- members: Array of Objects {customer_id, relationship, guardian_id}
- shared_benefits: Boolean
- family_plan_id: ObjectId
- combined_points: Number (calculated)
- combined_wallet: Number (calculated)
- family_tier: String (calculated)
```

### 11.2 Add Family Member Page
```
┌─────────────────────────────────────────────────────────────┐
│                   ADD FAMILY MEMBER                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Family: Sharma Family (FAM-001)                            │
│ Family Head: Rahul Sharma                                  │
│                                                             │
│ ┌─── Member Type ─────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ ● Add Existing Customer                                 │ │
│ │ ○ Create New Customer                                   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Search Existing Customer ────────────────────────────┐ │
│ │                                                         │ │
│ │ Search: [Phone, Email, Name, Customer ID...] [🔍]      │ │
│ │                                                         │ │
│ │ Search Results:                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ 👩 Priya Sharma                                     │ │ │
│ │ │ Phone: +91-9876543220 | Email: priya@email.com     │ │ │
│ │ │ DOB: 20/07/1988 | Customer ID: CUST-002            │ │ │
│ │ │ Current Family: None                                │ │ │
│ │ │ [✅ Select This Customer]                           │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ 👧 Ananya Sharma                                    │ │ │
│ │ │ Phone: N/A | Email: N/A                            │ │ │
│ │ │ DOB: 15/05/2012 | Customer ID: CUST-003            │ │ │
│ │ │ Current Family: None                                │ │ │
│ │ │ [✅ Select This Customer]                           │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Relationship Details ────────────────────────────────┐ │
│ │                                                         │ │
│ │ Selected Customer: Priya Sharma (CUST-002)             │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Relationship*   │ │ Guardian (if minor)             │ │
│ │ │ [Spouse ▼]      │ │ [N/A - Adult ▼] │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Relationship Options:                                   │ │
│ │ • Spouse • Son • Daughter • Father • Mother           │ │
│ │ • Brother • Sister • Grandfather • Grandmother        │ │
│ │ • Uncle • Aunt • Cousin • Other                       │ │
│ │                                                         │ │
│ │ Guardian Options (for minors):                          │ │
│ │ • Rahul Sharma (Family Head)                           │ │
│ │ • Other family members (when added)                    │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Additional Notes                                    │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ │ e.g., "Primary contact for medical decisions"      │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Benefits & Permissions ──────────────────────────────┐ │
│ │                                                         │ │
│ │ Family Benefits Access:                                 │ │
│ │ ☑ Shared loyalty points pool                           │ │
│ │ ☑ Family discount eligibility                          │ │
│ │ ☑ Shared wallet access (with approval)                 │ │
│ │ ☑ Family plan coverage                                  │ │
│ │ ☑ Emergency contact notifications                       │ │
│ │                                                         │ │
│ │ Account Permissions:                                    │ │
│ │ ☐ Can make purchases for other family members          │ │
│ │ ☐ Can view other members' prescriptions               │ │
│ │ ☐ Can schedule appointments for others                 │ │
│ │ ☐ Can receive family account notifications             │ │
│ │                                                         │ │
│ │ Communication Preferences:                              │ │
│ │ ☑ Include in family communication                      │ │
│ │ ☑ Send individual reminders                            │ │
│ │ ☐ Primary contact for family matters                   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Confirmation ────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Summary:                                                │ │
│ │ • Adding: Priya Sharma (CUST-002) to Sharma Family     │ │
│ │ • Relationship: Spouse of Rahul Sharma                 │ │
│ │ • Benefits: Full family benefits access                │ │
│ │ • Permissions: Standard member permissions             │ │
│ │                                                         │ │
│ │ ☑ Send welcome notification to new family member       │ │
│ │ ☑ Update loyalty tier calculation for family           │ │
│ │ ☑ Apply family discounts to existing orders            │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Cancel] [Save as Draft] [Add to Family]                   │
│                                                             │
│ ┌─── Current Family Members ──────────────────────────────┐ │
│ │ 👨 Rahul Sharma (Head) - CUST-001                      │ │
│ │ 👧 Ananya Sharma (Daughter) - CUST-003                 │ │
│ │ 👦 Arjun Sharma (Son) - CUST-004                       │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 12. Loyalty Management

### 12.1 Loyalty Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                  LOYALTY MANAGEMENT                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [⚙️ Loyalty Settings] [📊 Analytics] [📋 Rules] [🎁 Rewards]│
│                                                             │
│ ┌─── Program Overview ────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Total Members: 8,945       Active: 7,234 (81%)         │ │
│ │ Points Issued: 2.4M        Points Redeemed: 1.8M       │ │
│ │ Outstanding Points: 600K   Expired: 45K (1.9%)         │ │
│ │ Program ROI: 340%          Member Retention: 89%       │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Tier Distribution ───────────────────────────────────┐ │
│ │                                                         │ │
│ │ 🥉 Bronze: 4,567 members (51%)                         │ │
│ │    Avg Points: 234 | Avg Spend: ₹12,400/year          │ │
│ │                                                         │ │
│ │ 🥈 Silver: 2,890 members (32%)                         │ │
│ │    Avg Points: 1,245 | Avg Spend: ₹28,900/year        │ │
│ │                                                         │ │
│ │ 🥇 Gold: 1,234 members (14%)                           │ │
│ │    Avg Points: 3,456 | Avg Spend: ₹56,700/year        │ │
│ │                                                         │ │
│ │ 💎 Platinum: 254 members (3%)                          │ │
│ │    Avg Points: 8,901 | Avg Spend: ₹1,24,500/year      │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Current Loyalty Rules ───────────────────────────────┐ │
│ │                                                         │ │
│ │ 📋 Active Rule: Standard Loyalty Program v2.1          │ │
│ │ Effective: 01/01/2024 to 31/12/2024                    │ │
│ │                                                         │ │
│ │ Earning Rules:                                          │ │
│ │ • Inhouse Brands: 2 points per ₹100                   │ │
│ │ • International Brands: 1 point per ₹100              │ │
│ │ • Maximum per invoice: 500 points                      │ │
│ │                                                         │ │
│ │ Tier Bonuses:                                           │ │
│ │ • Bronze: 0% bonus  • Silver: 10% bonus               │ │
│ │ • Gold: 25% bonus   • Platinum: 50% bonus             │ │
│ │                                                         │ │
│ │ Burning Rules:                                          │ │
│ │ • 1 point = ₹1 value                                  │ │
│ │ • Maximum burn: 50% of invoice value                   │ │
│ │ • Minimum step: 10 points                              │ │
│ │                                                         │ │
│ │ Expiry: 24 months from earning date                    │ │
│ │                                                         │ │
│ │ [✏️ Edit Rules] [📊 Rule Performance] [📋 Version History]│ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Recent Transactions ─────────────────────────────────┐ │
│ │                                                         │ │
│ │ 🎁 Rahul Sharma earned 156 points (Order #1234)        │ │
│ │    Base: 124 pts + Gold Bonus: 32 pts | 2 hours ago   │ │
│ │                                                         │ │
│ │ 💰 Priya Patel redeemed 500 points (₹500)              │ │
│ │    Order #1235 | Silver member | 4 hours ago          │ │
│ │                                                         │ │
│ │ 🎁 Amit Kumar earned 89 points (Order #1236)           │ │
│ │    Base: 89 pts + Bronze Bonus: 0 pts | 1 day ago     │ │
│ │                                                         │ │
│ │ 💰 Sunita Joshi redeemed 1200 points (₹1200)           │ │
│ │    Order #1237 | Platinum member | 2 days ago         │ │
│ │                                                         │ │
│ │ [📊 View All Transactions] [📈 Transaction Analytics]   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Alerts & Notifications ──────────────────────────────┐ │
│ │                                                         │ │
│ │ ⚠️ 156 customers have points expiring in 30 days       │ │
│ │ 🎯 23 customers eligible for tier upgrade              │ │
│ │ 📈 Silver tier growth +15% this month                  │ │
│ │ 🔄 45 customers downgraded due to inactivity           │ │
│ │                                                         │ │
│ │ [🔔 Manage Alerts] [📧 Send Notifications]             │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 12.2 Loyalty Rule Configuration
```
┌─────────────────────────────────────────────────────────────┐
│                 LOYALTY RULE CONFIGURATION                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Rule: Standard Loyalty Program v2.2 (Draft)                │
│ [← Back] [💾 Save Draft] [👁️ Preview] [✅ Activate]        │
│                                                             │
│ ┌─── Basic Information ───────────────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Rule Name*      │ │ Version         │                 │ │
│ │ │ [Standard___]   │ │ [v2.2_______]   │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Effective From* │ │ Effective To    │                 │ │
│ │ │ [01/01/2025]    │ │ [31/12/2025]    │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Description                                         │ │ │
│ │ │ [Standard loyalty program with tier-based bonuses] │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Point Earning Rules ─────────────────────────────────┐ │
│ │                                                         │ │
│ │ Base Earning Rate:                                      │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Inhouse Brands  │ │ International   │                 │ │
│ │ │ [2__] pts/₹100  │ │ [1__] pts/₹100  │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Tier-based Bonus:                                       │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ 🥉 Bronze: [0___]% bonus                            │ │ │
│ │ │ 🥈 Silver: [10__]% bonus                            │ │ │
│ │ │ 🥇 Gold: [25__]% bonus                              │ │ │
│ │ │ 💎 Platinum: [50__]% bonus                          │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ Earning Limits:                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Max per Invoice │ │ Max per Month   │                 │ │
│ │ │ [500_] points   │ │ [2000] points   │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Exclusions:                                             │ │
│ │ Categories: ☐ Gift Cards ☐ Services ☐ Repairs         │ │
│ │ Brands: [Add brands to exclude...]                     │ │
│ │ SKUs: [Add specific SKUs to exclude...]                │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Point Burning Rules ─────────────────────────────────┐ │
│ │                                                         │ │
│ │ Redemption Value:                                       │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Point Value     │ │ Minimum Step    │                 │ │
│ │ │ 1 pt = ₹[1___]  │ │ [10__] points   │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Burning Limits:                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Max % of Invoice│ │ Min Cart Value  │                 │ │
│ │ │ [50__]%         │ │ ₹[500_]         │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Burning Exclusions:                                     │ │
│ │ Categories: ☐ Gift Cards ☐ Discounted Items           │ │
│ │ Brands: [Add brands where points can't be used...]     │ │
│ │ SKUs: [Add specific SKUs...]                           │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Point Expiry Rules ──────────────────────────────────┐ │
│ │                                                         │ │
│ │ Expiry Period:                                          │ │
│ │ ● Points expire after [24] months                      │ │
│ │ ○ Points never expire                                   │ │
│ │ ○ Custom expiry rules                                   │ │
│ │                                                         │ │
│ │ Expiry Notifications:                                   │ │
│ │ ☑ Notify 60 days before expiry                         │ │
│ │ ☑ Notify 30 days before expiry                         │ │
│ │ ☑ Notify 7 days before expiry                          │ │
│ │ ☐ Notify on expiry date                                │ │
│ │                                                         │ │
│ │ Grace Period:                                           │ │
│ │ ☐ Allow [7] days grace period after expiry            │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Tier Qualification Rules ────────────────────────────┐ │
│ │                                                         │ │
│ │ Tier Upgrade Criteria (Annual):                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ 🥉→🥈 Silver: Spend ≥ ₹[25,000] OR Points ≥ [1000] │ │ │
│ │ │ 🥈→🥇 Gold: Spend ≥ ₹[50,000] OR Points ≥ [2500]   │ │ │
│ │ │ 🥇→💎 Platinum: Spend ≥ ₹[100,000] OR Points ≥ [5000]│ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ Tier Maintenance:                                       │ │
│ │ ● Annual review and adjustment                          │ │
│ │ ○ Quarterly review                                      │ │
│ │ ○ Monthly review                                        │ │
│ │                                                         │ │
│ │ Downgrade Protection:                                   │ │
│ │ ☑ 6 months grace period before downgrade              │ │
│ │ ☐ Immediate downgrade if criteria not met             │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Cancel] [💾 Save Draft] [👁️ Preview Impact] [✅ Activate] │
│                                                             │
│ ┌─── Impact Preview ──────────────────────────────────────┐ │
│ │ Based on last 12 months data:                          │ │
│ │ • Points to be earned: +15% (due to bonus increase)    │ │
│ │ • Affected customers: 8,945 members                    │ │
│ │ • Tier changes: ~234 upgrades, ~45 downgrades         │ │
│ │ • Estimated cost impact: +₹45,000/month               │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- rule_id: String (auto-generated)
- name: String (required)
- version: String
- effective_from: Date (required)
- effective_to: Date
- description: String
- base_earning_rate: Object {inhouse, international}
- tier_bonus: Object {bronze, silver, gold, platinum}
- earning_limits: Object {per_invoice, per_month}
- exclusions: Object {categories, brands, skus}
- point_value: Number
- burning_limits: Object {max_percentage, min_cart_value}
- burning_exclusions: Object {categories, brands, skus}
- expiry_months: Number
- tier_criteria: Object {silver, gold, platinum}
- is_active: Boolean
```

---

This is Part 3 of the complete wireframe guide. The document continues with detailed wireframes for all remaining modules including ERP, Financial Management, Purchase Management, Sales Management, Service Management, Analytics, and more. Would you like me to continue with Part 4 covering the remaining modules?
