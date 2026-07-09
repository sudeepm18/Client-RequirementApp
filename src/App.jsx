import { useState } from 'react'
import './App.css'
import Userdetails from './Components/Userdetails'

function App() {
  const [currentStep, setCurrentStep] = useState('details'); // 'details', 'main'
  const [userData, setUserData] = useState(null);

  const handleDetailsComplete = (data) => {
    setUserData(data);
    setCurrentStep('main');
  };

  const handleReset = () => {
    setUserData(null);
    setCurrentStep('details');
  };

  const handleDownloadWordDoc = () => {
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

          <!-- Footer Definition with GWCDATA.AI Watermark -->
          <div style="mso-element: footer" id="f1">
            <p class="MsoFooter" style="text-align: center;">
              <span style="font-size: 10pt; font-weight: bold; letter-spacing: 2px; color: #cccccc; opacity: 0.7;">GWCDATA.AI</span>
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Create a Blob from the HTML content and trigger a download as a .doc file
    const blob = new Blob(['\ufeff' + htmlContent], {
      type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", url);
    downloadAnchor.setAttribute("download", `Requirement_${userData.reqId || 'Receipt'}.doc`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {currentStep === 'details' && (
        <Userdetails onNext={handleDetailsComplete} />
      )}
      
      {/* Main App Content - Thank You Page */}
      <div className={`transition-opacity duration-1000 ${currentStep !== 'main' ? 'hidden opacity-0' : 'opacity-100'}`}>
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 relative overflow-x-hidden overflow-y-auto px-4 py-12 transition-colors duration-300">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 dark:from-blue-900/20 via-gray-50 dark:via-gray-950 to-gray-50 dark:to-gray-950 opacity-70 pointer-events-none fixed"></div>

          <div className="relative z-10 max-w-xl w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 md:p-10 shadow-2xl text-center space-y-6 animate-scale-in">
            {/* Animated Check Icon */}
            <div className="w-24 h-24 bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.15)]">
              <svg className="w-12 h-12 text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Thank You!
              </h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                Your project requirements have been successfully submitted and stored.
              </p>
            </div>

            {/* Submission Detail Card */}
            {userData && (
              <div className="bg-gray-50 dark:bg-gray-950/50 border border-gray-150 dark:border-gray-800/80 rounded-2xl p-6 text-left space-y-3.5">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-800">
                  <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Submission Receipt</span>
                  <span className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-full font-mono">
                    {userData.reqId || 'REQ-SUCCESS'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Full Name</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.name}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Company</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.companyName}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Your Role</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.role}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 dark:text-gray-500 font-semibold uppercase">Requirement Type</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{userData.requirement}</span>
                  </div>
                </div>
              </div>
            )}

            <p className="text-xs text-gray-400 dark:text-gray-500">
              Our engineering team will review the details and reach out shortly to discuss the next steps.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:ring-4 focus:ring-blue-500/30 flex items-center justify-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <span>Submit Another</span>
              </button>
              
              <button
                type="button"
                onClick={handleDownloadWordDoc}
                className="w-full sm:w-auto px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-bold text-sm rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>Download Word Doc</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>
  );
}

export default App;
