/**
 * Generates and downloads a formatted Microsoft Word document (.doc)
 * containing the client's submitted project requirements.
 * Includes a footer watermark "GWCDATA.AI".
 * 
 * @param {Object} userData - The form payload containing personal info and requirement details
 */
export const downloadWordDoc = (userData) => {
  if (!userData) return;

  const labelMap = {
    name: "Full Name",
    role: "Your Role",
    companyName: "Company Name",
    requirement: "Requirement Type",
    businessArea: "Business Area",
    moduleProcess: "Module / Process",
    subModule: "Sub Module",
    requirementDescription: "Requirement Description",
    businessObjective: "Business Objective",
    processFlow: "Process Flow",
    endOutcome: "End Outcome",
    decisionPoints: "Decision Points",
    integrationRequired: "Integration Required (Y/N)",
    dataSources: "Data Sources / Systems",
    noOfIntegrations: "No. of Integrations",
    approxDataSets: "Approx No. of Data Sets",
    approxFields: "Approx. No. of Fields",
    dataReadiness: "Data Readiness",
    dataRefreshFrequency: "Data Refresh Frequency",
    noOfDashboards: "No. of Dashboards",
    noOfPagesScreens: "No. of Pages / Screens",
    keyKPIs: "Key KPIs / Reporting Expectations",
    noOfMeasures: "No. of Measures",
    drillDownFilters: "Drill-down / Filters Required",
    frequencyOfDashboardUsage: "Frequency of Dashboard Usage",
    noOfRoles: "No. of Roles",
    rowLevelSecurity: "Row-Level Security",
    dataModelingComplexity: "Data Modeling Complexity",
    integrationComplexity: "Integration Complexity",
    noOfVisuals: "No. of Visuals",
    testingEffort: "Testing Effort",
    priority: "Priority",
    criticality: "Criticality",
    currentPainPoints: "Current Pain Points",
    successCriteria: "Success Criteria",
    remarks: "Remarks"
  };

  const dateFormatted = userData.Timestamp ? new Date(userData.Timestamp).toLocaleString() : new Date().toLocaleString();
  
  let rowsHtml = '';
  Object.keys(labelMap).forEach(key => {
    const value = userData[key];
    if (value !== undefined && value !== null && value !== '') {
      rowsHtml += `
        <tr>
          <td style="font-weight: bold; width: 40%; border: 1px solid #dddddd; padding: 10px; background-color: #f9f9f9; font-family: Arial, sans-serif; font-size: 11pt;">${labelMap[key]}</td>
          <td style="border: 1px solid #dddddd; padding: 10px; font-family: Arial, sans-serif; font-size: 11pt;">${String(value).replace(/\n/g, '<br/>')}</td>
        </tr>
      `;
    }
  });

  const htmlContent = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <title>Requirement Specifications - ${userData.reqId || 'Receipt'}</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page Section1 {
          size: 8.5in 11.0in;
          margin: 1.0in 1.0in 1.0in 1.0in;
          mso-header-margin: .5in;
          mso-footer-margin: .5in;
          mso-footer: f1;
        }
        div.Section1 { page: Section1; }
        
        p.MsoFooter, li.MsoFooter, div.MsoFooter {
          margin: 0in;
          margin-bottom: .0001pt;
          mso-pagination: widow-orphan;
          font-family: "Arial", sans-serif;
          font-size: 9pt;
          color: #a0a0a0;
        }
        
        h1 {
          font-family: "Arial", sans-serif;
          font-size: 20pt;
          color: #1B365D;
          border-bottom: 2px solid #1B365D;
          padding-bottom: 5px;
          margin-bottom: 20px;
        }
        
        h2 {
          font-family: "Arial", sans-serif;
          font-size: 14pt;
          color: #333333;
          margin-top: 20px;
          margin-bottom: 10px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
          margin-bottom: 15px;
        }
      </style>
    </head>
    <body>
      <div class="Section1">
        <h1>PROJECT REQUIREMENT SPECIFICATION</h1>
        
        <table style="width: 100%; border: none; margin-bottom: 30px;">
          <tr>
            <td style="border: none; padding: 5px; font-family: Arial, sans-serif; font-size: 10pt; color: #555555;">
              <strong>Requirement ID:</strong> ${userData.reqId || 'N/A'}<br/>
              <strong>Date Submitted:</strong> ${dateFormatted}
            </td>
            <td style="border: none; padding: 5px; text-align: right; font-family: Arial, sans-serif; font-size: 10pt; color: #555555;">
              <strong>Company:</strong> ${userData.companyName || 'N/A'}<br/>
              <strong>Submitted By:</strong> ${userData.name || 'N/A'}
            </td>
          </tr>
        </table>

        <h2>Requirement Details</h2>
        <table style="border: 1px solid #dddddd; border-collapse: collapse; width: 100%;">
          <thead>
            <tr style="background-color: #1B365D;">
              <th style="border: 1px solid #dddddd; padding: 12px; color: white; text-align: left; font-family: Arial, sans-serif; font-size: 12pt;">Field Name</th>
              <th style="border: 1px solid #dddddd; padding: 12px; color: white; text-align: left; font-family: Arial, sans-serif; font-size: 12pt;">Details</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <br/>
        <p style="font-family: Arial, sans-serif; font-size: 9.5pt; color: #666666; text-align: center; margin-top: 40px; border-top: 1px solid #eeeeee; padding-top: 10px;">
          This document was automatically generated by the GWC Requirement Intake Portal.
        </p>

        <!-- Footer Definition with GWCDATA.AI Watermark (hidden from inline body flow) -->
        <div style="display:none">
          <div style="mso-element: footer" id="f1">
            <p class="MsoFooter" style="text-align: center;">
              <span style="font-size: 10pt; font-weight: bold; letter-spacing: 2px; color: #cccccc; opacity: 0.7;">GWCDATA.AI</span>
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  // Create a Blob from the HTML content and trigger a download as a .doc file
  const blob = new Blob(['\ufeff' + htmlContent], {
    type: 'application/octet-stream'
  });
  
  const url = URL.createObjectURL(blob);
  const downloadAnchor = document.createElement('a');
  downloadAnchor.style.display = 'none';
  downloadAnchor.href = url;
  downloadAnchor.download = `Requirement_${userData.reqId || 'Receipt'}.doc`;
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  document.body.removeChild(downloadAnchor);
  window.URL.revokeObjectURL(url);
};
