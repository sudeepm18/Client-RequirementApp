import React, { useState, useEffect } from 'react';

const Requirement = ({ onDataChange }) => {
  const [formData, setFormData] = useState({
    requirement: '',
    businessArea: '',
    moduleProcess: '',
    subModule: '',
    requirementDescription: '',
    businessObjective: '',
    processFlow: '',
    endOutcome: '',
    decisionPoints: '',
    dataSources: '',
    integrationRequired: '',
    noOfIntegrations: '',
    approxDataSets: '',
    approxFields: '',
    dataReadiness: '',
    dataRefreshFrequency: '',
    noOfDashboards: '',
    noOfPagesScreens: '',
    keyKPIs: '',
    noOfMeasures: '',
    drillDownFilters: '',
    uxComplexity: '',
    noOfRoles: '',
    rowLevelSecurity: '',
    dataModelingComplexity: '',
    integrationComplexity: '',
    noOfVisuals: '',
    testingEffort: '',
    priority: '',
    criticality: '',
    frequencyOfDashboardUsage: '',
    currentPainPoints: '',
    successCriteria: '',
    remarks: ''
  });

  const isDashboard = formData.requirement === 'Dashboard' || formData.requirement === 'Web application and dashboard';
  const isApp = formData.requirement === 'web app' || formData.requirement === 'Web application and dashboard';

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (onDataChange) {
      onDataChange(formData);
    }
  }, [formData, onDataChange]);
  const inputClasses = "w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg px-4 py-3 outline-none transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-600 focus:bg-white dark:focus:bg-gray-800 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder-gray-400 dark:placeholder-gray-500 shadow-sm";
  const labelClasses = "block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider transition-colors group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400";

  return (
    <div className="w-full space-y-8 animate-fade-in-up" style={{ animation: 'fadeInUp 0.5s ease-out forwards', animationDelay: '0.2s', opacity: 0 }}>
      
      {/* Section: Main Requirement */}
      <div className="space-y-6 border-b border-gray-200 dark:border-gray-800 pb-8">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">2. Requirement Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
          <div className="w-full space-y-1.5 group md:col-span-1">
            <label htmlFor="requirement" className={labelClasses}>
              Choose your REquirement
            </label>
            <div className="relative w-full">
              <select
                id="requirement"
                name="requirement"
                value={formData.requirement || ''}
                onChange={onChange}
                required
                className={`${inputClasses} appearance-none cursor-pointer pr-10`}
              >
                <option value="" disabled>Select your requirement...</option>
                <option value="Web application and dashboard">Web Application and Dashboard</option>
                <option value="web app">Web Application</option>
                <option value="Dashboard">Dashboard</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section: Business & Module Details */}
      <div className="space-y-6 border-b border-gray-200 dark:border-gray-800 pb-8">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">3. Business Area & Modules</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
          <div className="w-full space-y-1.5 group">
            <label htmlFor="businessArea" className={labelClasses}>Business Area</label>
            <input type="text" id="businessArea" name="businessArea" value={formData.businessArea || ''} onChange={onChange} placeholder="e.g. Finance, HR" className={inputClasses} />
          </div>

          <div className="w-full space-y-1.5 group">
            <label htmlFor="moduleProcess" className={labelClasses}>Module / Process</label>
            <input type="text" id="moduleProcess" name="moduleProcess" value={formData.moduleProcess || ''} onChange={onChange} placeholder="e.g. Payroll Processing" className={inputClasses} />
          </div>

          <div className="w-full space-y-1.5 group">
            <label htmlFor="subModule" className={labelClasses}>Sub Module</label>
            <input type="text" id="subModule" name="subModule" value={formData.subModule || ''} onChange={onChange} placeholder="e.g. Tax Calculation" className={inputClasses} />
          </div>
        </div>
      </div>

      {/* Section: In-Depth Descriptions */}
      <div className="space-y-6 border-b border-gray-200 dark:border-gray-800 pb-8">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">4. Requirement Definitions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start">
          <div className="w-full space-y-1.5 group md:col-span-2">
            <label htmlFor="requirementDescription" className={labelClasses}>Requirement Description (1-2 lines)</label>
            <textarea id="requirementDescription" name="requirementDescription" value={formData.requirementDescription || ''} onChange={onChange} rows="2" placeholder="Briefly describe what needs to be built or solved..." className={`${inputClasses} resize-none`}></textarea>
          </div>

          <div className="w-full space-y-1.5 group">
            <label htmlFor="businessObjective" className={labelClasses}>Business Objective</label>
            <textarea id="businessObjective" name="businessObjective" value={formData.businessObjective || ''} onChange={onChange} rows="3" placeholder="What is the main goal or ROI?" className={`${inputClasses} resize-none`}></textarea>
          </div>

          <div className="w-full space-y-1.5 group">
            <label htmlFor="processFlow" className={labelClasses}>Process Flow (Business - step by step)</label>
            <textarea id="processFlow" name="processFlow" value={formData.processFlow || ''} onChange={onChange} rows="3" placeholder="1. First step...&#10;2. Second step..." className={`${inputClasses} resize-none`}></textarea>
          </div>
        </div>
      </div>

      {/* Section: Outcomes & Decisions */}
      <div className="space-y-6 pb-8">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">5. Outcomes & Decisions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start">
          <div className="w-full space-y-1.5 group">
            <label htmlFor="endOutcome" className={labelClasses}>End Outcome</label>
            <textarea id="endOutcome" name="endOutcome" value={formData.endOutcome || ''} onChange={onChange} rows="3" placeholder="What does success look like?" className={`${inputClasses} resize-none`}></textarea>
          </div>

          <div className="w-full space-y-1.5 group">
            <label htmlFor="decisionPoints" className={labelClasses}>Decision Points</label>
            <textarea id="decisionPoints" name="decisionPoints" value={formData.decisionPoints || ''} onChange={onChange} rows="3" placeholder="Any conditional logic or approvals required?" className={`${inputClasses} resize-none`}></textarea>
          </div>
        </div>
      </div>

      {/* Conditionally Rendered Section: Data & Integration */}
      {formData.requirement && (
        <div className="space-y-6 pb-8 border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in-up">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest text-blue-600 dark:text-blue-400">
            6. Data & Integration
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 w-full items-start">

            <div className="w-full space-y-1.5 group">
              <label htmlFor="integrationRequired" className={labelClasses}>Integration Required (Y/N)</label>
              <div className="relative w-full">
                <select id="integrationRequired" name="integrationRequired" value={formData.integrationRequired || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            {formData.integrationRequired === 'Yes' && (
              <>
                <div className="w-full space-y-1.5 group xl:col-span-1">
                  <label htmlFor="dataSources" className={labelClasses}>Data Sources / Systems</label>
                  <input type="text" id="dataSources" name="dataSources" value={formData.dataSources || ''} onChange={onChange} placeholder="e.g. Salesforce, SAP" className={inputClasses} />
                </div>

                <div className="w-full space-y-1.5 group">
                  <label htmlFor="noOfIntegrations" className={labelClasses}>No. of Integrations</label>
                  <input type="number" id="noOfIntegrations" name="noOfIntegrations" value={formData.noOfIntegrations || ''} onChange={onChange} placeholder="e.g. 3" className={inputClasses} />
                </div>

                <div className="w-full space-y-1.5 group">
                  <label htmlFor="approxDataSets" className={labelClasses}>Approx No. of Data Sets</label>
                  <input type="number" id="approxDataSets" name="approxDataSets" value={formData.approxDataSets || ''} onChange={onChange} placeholder="e.g. 10" className={inputClasses} />
                </div>

                <div className="w-full space-y-1.5 group">
                  <label htmlFor="approxFields" className={labelClasses}>Approx No. of Fields</label>
                  <input type="number" id="approxFields" name="approxFields" value={formData.approxFields || ''} onChange={onChange} placeholder="e.g. 50" className={inputClasses} />
                </div>

                <div className="w-full space-y-1.5 group">
                  <label htmlFor="dataReadiness" className={labelClasses}>Data Readiness</label>
                  <div className="relative w-full">
                    <select id="dataReadiness" name="dataReadiness" value={formData.dataReadiness || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                      <option value="" disabled>Select status...</option>
                      <option value="Ready">Ready</option>
                      <option value="Partial">Partial</option>
                      <option value="Not Ready">Not Ready</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                      <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="w-full space-y-1.5 group xl:col-span-1">
                  <label htmlFor="dataRefreshFrequency" className={labelClasses}>Data Refresh Frequency</label>
                  <input type="text" id="dataRefreshFrequency" name="dataRefreshFrequency" value={formData.dataRefreshFrequency || ''} onChange={onChange} placeholder="e.g. Daily, Real-time" className={inputClasses} />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Conditionally Rendered Section: Specific Requirements (App / Dashboard) */}
      {formData.requirement && (
        <div className="space-y-6 pb-8 border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in-up">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest text-purple-600 dark:text-purple-400">
            7. Specific Requirements
          </h3>
          
          {/* App Fields */}
          {isApp && (
            <div className={`grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 w-full items-start ${isDashboard ? 'pb-6 border-b border-gray-200 dark:border-gray-800/60' : ''}`}>
              <div className="w-full space-y-1.5 group">
                <label htmlFor="noOfPagesScreens" className={labelClasses}>No. of Pages / Screens</label>
                <input type="number" id="noOfPagesScreens" name="noOfPagesScreens" value={formData.noOfPagesScreens || ''} onChange={onChange} placeholder="e.g. 5" className={inputClasses} />
              </div>
              <div className="w-full space-y-1.5 group">
                <label htmlFor="uxComplexity" className={labelClasses}>UX Complexity</label>
                <div className="relative w-full">
                  <select id="uxComplexity" name="uxComplexity" value={formData.uxComplexity || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                    <option value="" disabled>Select...</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                    <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                  </div>
                </div>
              </div>

              {!isDashboard && (
                <div className="w-full space-y-1.5 group">
                  <label htmlFor="drillDownFilters" className={labelClasses}>Drill-down / Filters Required (Y/N)</label>
                  <div className="relative w-full">
                    <select id="drillDownFilters" name="drillDownFilters" value={formData.drillDownFilters || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                      <option value="" disabled>Select...</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                      <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dashboard Fields */}
          {isDashboard && (
            <div className={`grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 w-full items-start ${isApp ? 'pt-6' : ''}`}>
              <div className="w-full space-y-1.5 group">
                <label htmlFor="noOfDashboards" className={labelClasses}>No. of Dashboards</label>
                <input type="number" id="noOfDashboards" name="noOfDashboards" value={formData.noOfDashboards || ''} onChange={onChange} placeholder="e.g. 2" className={inputClasses} />
              </div>
              <div className="w-full space-y-1.5 group xl:col-span-2">
                <label htmlFor="keyKPIs" className={labelClasses}>Key KPIs / Reporting Expectations</label>
                <textarea id="keyKPIs" name="keyKPIs" value={formData.keyKPIs || ''} onChange={onChange} rows="1" placeholder="List the primary KPIs..." className={`${inputClasses} resize-none`}></textarea>
              </div>
              <div className="w-full space-y-1.5 group">
                <label htmlFor="noOfMeasures" className={labelClasses}>No. of Measures (approx)</label>
                <input type="number" id="noOfMeasures" name="noOfMeasures" value={formData.noOfMeasures || ''} onChange={onChange} placeholder="e.g. 15" className={inputClasses} />
              </div>
              <div className="w-full space-y-1.5 group">
                <label htmlFor="drillDownFilters" className={labelClasses}>Drill-down / Filters Required (Y/N)</label>
                <div className="relative w-full">
                  <select id="drillDownFilters" name="drillDownFilters" value={formData.drillDownFilters || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                    <option value="" disabled>Select...</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                    <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                  </div>
                </div>
              </div>
              <div className="w-full space-y-1.5 group">
                <label htmlFor="frequencyOfDashboardUsage" className={labelClasses}>Frequency of Dashboard Usage</label>
                <input type="text" id="frequencyOfDashboardUsage" name="frequencyOfDashboardUsage" value={formData.frequencyOfDashboardUsage || ''} onChange={onChange} placeholder="e.g. Daily, Weekly" className={inputClasses} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Security & Access Section */}
      {formData.requirement && (
        <div className="space-y-6 pb-8 border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in-up">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            8. Security & Access
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start">
            {/* Common field for all options */}
            <div className="w-full space-y-1.5 group">
              <label htmlFor="noOfRoles" className={labelClasses}>No. of Roles</label>
              <input type="number" id="noOfRoles" name="noOfRoles" value={formData.noOfRoles || ''} onChange={onChange} placeholder="e.g. 3 (Admin, User, Manager)" className={inputClasses} />
            </div>

            <div className="w-full space-y-1.5 group">
              <label htmlFor="rowLevelSecurity" className={labelClasses}>Row-Level Security (Y/N)</label>
              <div className="relative w-full">
                <select id="rowLevelSecurity" name="rowLevelSecurity" value={formData.rowLevelSecurity || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Conditionally Rendered Section: Sizing / Complexity */}
      {formData.requirement && (
        <div className="space-y-6 pb-8 border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in-up">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest text-orange-600 dark:text-orange-400">
            9. Sizing / Complexity
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full items-start">
            
            <div className="w-full space-y-1.5 group">
              <label htmlFor="dataModelingComplexity" className={labelClasses}>Data Modeling Complexity</label>
              <div className="relative w-full">
                <select id="dataModelingComplexity" name="dataModelingComplexity" value={formData.dataModelingComplexity || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                </div>
              </div>
            </div>

            <div className="w-full space-y-1.5 group">
              <label htmlFor="integrationComplexity" className={labelClasses}>Integration Complexity</label>
              <div className="relative w-full">
                <select id="integrationComplexity" name="integrationComplexity" value={formData.integrationComplexity || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                </div>
              </div>
            </div>

            <div className="w-full space-y-1.5 group">
              <label htmlFor="testingEffort" className={labelClasses}>Testing Effort</label>
              <div className="relative w-full">
                <select id="testingEffort" name="testingEffort" value={formData.testingEffort || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                </div>
              </div>
            </div>

            {isDashboard && (
              <div className="w-full space-y-1.5 group">
                <label htmlFor="noOfVisuals" className={labelClasses}>No. of Visuals (approx)</label>
                <input type="number" id="noOfVisuals" name="noOfVisuals" value={formData.noOfVisuals || ''} onChange={onChange} placeholder="e.g. 10" className={inputClasses} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Conditionally Rendered Section: Additional Details */}
      {formData.requirement && (
        <div className="space-y-6 pb-8 border-t border-gray-200 dark:border-gray-800 pt-8 animate-fade-in-up">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            10. Project Metrics & Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full items-start">
            
            <div className="w-full space-y-1.5 group">
              <label htmlFor="priority" className={labelClasses}>Priority</label>
              <div className="relative w-full">
                <select id="priority" name="priority" value={formData.priority || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                </div>
              </div>
            </div>

            <div className="w-full space-y-1.5 group">
              <label htmlFor="criticality" className={labelClasses}>Criticality</label>
              <div className="relative w-full">
                <select id="criticality" name="criticality" value={formData.criticality || ''} onChange={onChange} className={`${inputClasses} appearance-none cursor-pointer pr-10`}>
                  <option value="" disabled>Select...</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                  <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                </div>
              </div>
            </div>

            <div className="w-full space-y-1.5 group xl:col-span-2">
              <label htmlFor="currentPainPoints" className={labelClasses}>Current Pain Points</label>
              <textarea id="currentPainPoints" name="currentPainPoints" value={formData.currentPainPoints || ''} onChange={onChange} rows="1" placeholder="What problems are we solving?" className={`${inputClasses} resize-none`}></textarea>
            </div>

            <div className="w-full space-y-1.5 group xl:col-span-2">
              <label htmlFor="successCriteria" className={labelClasses}>Success Criteria</label>
              <textarea id="successCriteria" name="successCriteria" value={formData.successCriteria || ''} onChange={onChange} rows="1" placeholder="How do we measure success?" className={`${inputClasses} resize-none`}></textarea>
            </div>

            <div className="w-full space-y-1.5 group xl:col-span-2">
              <label htmlFor="remarks" className={labelClasses}>Remarks</label>
              <textarea id="remarks" name="remarks" value={formData.remarks || ''} onChange={onChange} rows="1" placeholder="Any additional notes..." className={`${inputClasses} resize-none`}></textarea>
            </div>

          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Requirement;