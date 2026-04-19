# Payroll — simple explanation (what we want and why)

**Who is this for?** Anyone who asks you: *“Exactly what are you trying to ship for payroll?”*  
You can read from here or use it as your own talking points. No code, no Scrum jargon required.

---

## In one sentence

We want **monthly salary processing** to work like a **real office process**: numbers and approvals come from the **actual system**, not from **fake screens** that only *look* busy.

---

## The problem in plain words

Today, parts of the payroll journey can **look** complete on the screen (progress bars, steps, sample employees) even when the **real server** has not done that work—or we cannot **trust** what the screen shows.

**What we want instead:**  
Whatever you see on payroll screens should match **what really happened** in the company’s payroll and finance systems: who was included, what was calculated, who approved, and what was sent to accounts.

---

## What “real payroll” means (checklist you can say out loud)

1. **Correct people**  
   The list of employees in payroll should be the **real** list from HR/payroll rules—not hardcoded sample names.

2. **Real numbers**  
   Totals, deductions, and net pay should come from **calculations the server did**, not from numbers we typed into the UI for demo.

3. **A clear month-end story**  
   For a chosen month and year, there should be one **official payroll run** everyone agrees on (like “April 2026 payroll”), with a **status** everyone can see: draft, waiting for HR, waiting for finance, frozen, posted, reconciled—whatever our business uses.

4. **Real approvals**  
   When HR or Finance clicks approve or send back, that action should **hit the server** and **change the official status**. The button should not only animate on the screen.

5. **Handoff to finance**  
   When we “post” or “close” payroll, finance should see **real entries** (or a real job) in the finance side—not a pretend success message.

6. **Payslips**  
   Sending or printing payslips in bulk should use **real payslip records** for that month, not a mock list.

---

## How you can explain the “frontend vs backend” split without tech detail

- **Frontend** = what people **see and click** (screens, buttons, messages).  
- **Backend** = where the **truth** lives: who is paid how much, what is approved, what is locked.

**What we want:**  
The frontend should **show the truth from the backend**. If the backend is not ready, the screen should **say so** (error or “not available”) instead of **pretending** everything worked.

---

## What to say if someone asks: “Why does this matter?”

Because payroll touches **money and compliance**. If the UI lies or demos fake data, people can make wrong decisions—approve the wrong month, think everyone was paid, or miss exceptions. We want **one honest story** from start to finish each month.

---

## What to say if someone asks: “What’s the end goal?”

**End goal:** A payroll lead can pick a month, run through **generate → review → approvals → freeze → post to finance → reconcile**, and every step is backed by **server state** and **real numbers**, with **no fake progress** or **sample-only lists** in production.

---

## Short phrases you can reuse

- *“We’re not shipping a movie—we’re shipping payroll that matches the database.”*  
- *“No demo data in the live path.”*  
- *“If it didn’t happen on the server, the screen shouldn’t say it did.”*  
- *“One official payroll run per month, visible to HR and Finance.”*

---

## Related technical doc (for engineers / Scrum)

For structure, APIs, and sprint-style breakdown, see **`PAYROLL_SCRUM_DELIVERY_GUIDE.md`** in the same folder.
