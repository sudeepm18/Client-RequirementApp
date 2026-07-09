# Copy-Paste Prompt for Claude (Updated)

Below is the updated copy-paste prompt for Claude that contains the exact column headers you specified, in the correct order, along with user details columns.

***

### Copy the text below and paste it into Claude:

```text
Hi Claude,

I have a React application for collecting project requirements from clients. The form submissions are saved to a Google Spreadsheet using a Google Apps Script Web App. 

I need a Google Apps Script function called `setupSpreadsheet()` that I can run once in my Google Sheet's Apps Script editor (Extensions > Apps Script) to initialize and format the spreadsheet.

Please write a script that does the following:
1. Checks if a sheet named "Requirements" exists. If not, creates it.
2. In row 1, writes the following exact column headers from left to right (Columns A to AM):
   "Req ID", "Timestamp", "Full Name", "Your Role", "Company Name", "Requirement Type", "Business Area", "Module / Process", "Sub Module", "Requirement Description (1–2 lines)", "Business Objective", "Process Flow (Business – step by step)", "End Outcome", "Decision Points", "Data Sources / Systems", "Integration Required (Y/N)", "No. of Integrations", "Approx No. of Data Sets", "Approx. No. of Fields", "Data Readiness (Ready / Partial / Not Ready)", "Data Refresh Frequency", "No. of Dashboards", "No. of Pages / Screens", "Key KPIs / Reporting Expectations", "No. of Measures (approx)", "Drill-down / Filters Required (Y/N)", "UX Complexity (Low / Medium / High)", "No. of Roles", "Row-Level Security (Y/N)", "Data Modeling Complexity (Low / Medium / High)", "Integration Complexity (Low / Medium / High)", "No. of Visuals (approx)", "Testing Effort (Low / Medium / High)", "Priority", "Criticality", "Frequency of Dashboard Usage", "Current Pain Points", "Success Criteria", "Remarks"

3. Formats the header row:
   - Sets font weight to bold.
   - Sets background color to dark navy (#1B365D).
   - Sets font color to white.
   - Vertically and horizontally aligns text to the center.
   - Sets text wrapping to enabled.
   - Freezes the header row so it stays at the top when scrolling.
4. Auto-resizes all columns to fit the headers nicely.
5. Adds 2 rows of clean dummy data matching the columns so I can verify the layout.

Please provide the complete, clean Google Apps Script code and brief instructions on how to paste and run it in the spreadsheet editor.
```
