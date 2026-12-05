# How to Post, Edit, or Remove Jobs on the ABIS Website

This guide is written for HR and hiring managers. No coding tools or terminal commands are required — you can publish or update job openings directly from GitHub in your browser.

---

## Step 1: Open `data/jobs.ts` on GitHub

1. Go to the repository on GitHub: `https://github.com/Himajakrishna07/test_abis1`
2. Make sure the branch selector at the top-left shows **`main`**.
3. Open the **`data`** folder, then click **`jobs.ts`**.
4. Click the **pencil icon** ("Edit this file") in the top-right corner of the file view.

---

## Step 2: Copy the Template Entry

At the top of `data/jobs.ts`, there is a commented-out example between `// START TEMPLATE` and `// END TEMPLATE`:

1. Select and copy everything inside the template block — from the opening `{` to the closing `},`.
2. Scroll down to the bottom of the file where it says:
   ```ts
   export const jobs: JobListing[] = [];
   ```
3. Replace `[]` with:
   ```ts
   export const jobs: JobListing[] = [
     // Paste your copied job object here
   ];
   ```
   *(If other jobs are already listed, paste yours after the last `},` inside `[` and `]`.)*

---

## Step 3: Edit the Job Fields

Update each field with the real job details:

- **`id`**: A short URL-friendly identifier using only lowercase letters, numbers, and hyphens (no spaces). Example: `"rtl-design-engineer-hyderabad"`. Every job must have a unique `id`.
- **`title`**: The job title, e.g. `"Senior RTL Design Engineer"`.
- **`category`**: Must be one of these exact five options:
  - `"IT"`
  - `"VLSI"`
  - `"Embedded"`
  - `"Semicon"`
  - `"AI"`
- **`location`**: City or region, e.g. `"Hyderabad"`, `"Bengaluru"`, or `"USA"`.
- **`type`**: Employment type, e.g. `"Full-time"` or `"Contract"`.
- **`experience`**: Experience range, e.g. `"5-8 years"`.
- **`postedOn`**: Date in `YYYY-MM-DD` format, e.g. `"2026-12-05"`.
- **`summary`**: A 1-2 sentence overview of the role.
- **`responsibilities`**: A list of bullet strings inside `["...", "..."]`.
- **`requirements`**: A list of qualification bullet strings inside `["...", "..."]`.
- **`skills`**: Short skill tags inside `["...", "..."]`.

**Tip:** Keep quotes (`"..."`) around every text value and keep a comma after each field.

---

## Step 4: Commit Changes to `main`

1. Click **"Commit changes..."** in the top-right corner.
2. Enter a brief message such as `"Add Senior RTL Design Engineer opening"`.
3. Select **"Commit directly to the `main` branch"** and confirm.

---

## Step 5: Automatic Redeployment

Vercel monitors the `main` branch automatically. Within about **1 minute**, the live site will rebuild and publish your new job opening on `/careers` and `/careers/<id>`.

To **remove** a filled role, open `data/jobs.ts`, click the pencil icon, delete that role's `{ ... },` block, and commit to `main`.
