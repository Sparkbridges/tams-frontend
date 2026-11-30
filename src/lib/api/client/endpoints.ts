export const ENDPOINTS = {
  recruitmentApplicants: '/hrm/recruitment/job-application',
  documentSignedUrl: '/document/signed-url',
  // auth
  verifyCompanyUrl: '/auth/company/verify',
  login: '/auth/login',
  logout: '/auth/logout',
  getUser: '/user',
  forgotPassword: '/auth/forgot-password',

  // dashboard routes
  fetchEmployeeHomeDetails: '/home/admin',

  // attendance
  fetchAttendanceDashboardPunctuality: '/attendance/dashboard/punctuality',

  // -------------- organization routes ---------------------------------
  searchOrganizationEmployees: '/organization/employees/search',
  branches: '/organization/branches',
  deleteBulkBranches: '/organization/branches/delete',
  branchTypes: '/branch-types',
  countries: '/countries',
  states: '/states',
  cities: '/cities',
  department: '/organization/departments',
  deleteDepartment: '/organization/departments/delete',
  teams: '/organization/teams',
  deleteTeam: '/organization/teams/delete',
  employees: '/organization/employees',
  employeesArchiveCount: '/organization/employees/archives/count',
  archivedEmployees: '/organization/employees/archives',
  restoreArchivedEmployees: '/organization/employees/restore',
  deactivateEmployees: '/organization/employees/deactivate',
  activateEmployees: '/organization/employees/activate',
  getFieldsFromCsv: '/organization/employees/get-fields-from-csv',
  validateEmployeeData: '/organization/employees/validate-upload',
  getNextFreePin: '/organization/employees/next-free-pin',
  reValidateEmployeeData: '/organization/employees/revalidate-upload',
  uploadEmployeeData: '/organization/employees/commit-upload',
  uploadEmployeeDataStatus: '/organization/employees/commit-upload/status',
  getBanks: '/banks',
  employeeTypes: '/organization/employees/settings/types',
  employeeDesignations: '/organization/employees/settings/designations',
  employeeGrades: '/organization/employees/settings/grades',
  employeeCategories: '/organization/employees/settings/categories',
  employeeImageUpload: '/organization/employees/image-upload',
  organizationSystemSettingsRoles: '/organization/system-settings/roles',
  fetchEmployeeReports: '/organization/reports/employees/fetch',
  fetchDepartmentsAssignedToBranch:
    '/organization/branches/:branch_id/departments',
  organizationSystemSettingsGroupPermissionsByModules:
    '/organization/system-settings/group-permissions-by-modules',
  reassignRoleMembers: '/organization/system-settings/roles/reassign-members',
  organizationSystemSettingsAccountSettings:
    '/organization/system-settings/account-settings',
  publicHolidaySettings:
    '/organization/system-settings/public-holiday-settings',
  publicHolidays: '/public-holidays',
  customPublicHolidaySettings:
    '/organization/system-settings/public-holiday-settings/custom',
  cancelPublicHolidaySettings:
    '/organization/system-settings/public-holiday-settings/:id/cancel',
  inviteEmployees: '/organization/employees/invite',

  // org dashboard routes
  fetchOrganizationDashboardEntitiesCount:
    '/organization/dashboard/entities_count',
  fetchOrganizationDashboardEmployeesMonthOnMonth:
    '/organization/dashboard/employees_month_on_month',
  fetchOrganizationsDashboardEmployeePerBranch:
    '/organization/dashboard/employees_per_branch',
  fetchOrganizationsDashboardEmployeePerDepartment:
    '/organization/dashboard/employees_per_department',
  fetchOrganizationsDashboardEmployeePerAgeGroup:
    '/organization/dashboard/employees_per_age_group',

  // ------------------------- hrm routes ----------------------------------------
  getHrmExemptions: '/hrm/exemptions/view-all',
  hrmExemptions: '/hrm/exemptions',
  canApproveHrmExemption: '/hrm/exemptions/can/approve',
  approveHrmExemption: '/hrm/exemptions/approve',
  // leave
  hrmLeaves: '/hrm/leaves',
  hrmLeaveTypes: '/hrm/leaves/settings/leavetypes',
  updateLeaveTypesStatus: '/hrm/leaves/settings/leavetypes/:id/status',
  reassignPendingLeaves: '/hrm/leaves/reassign-pending',
  deleteLeaves: '/hrm/leaves/delete',
  getHrmLeaveTypeByEmployeeId: '/hrm/leave-types-by-employee',
  // reports
  fetchHrmReports: '/hrm/reports/generate-exemption-usage-reports',
  fetchHrmLeaveReports: '/hrm/reports/generate-leave-usage-reports',
  // hrm leave approvers
  hrmLeaveApprovers: '/hrm/leaves/settings/approversettings',

  // exemptions settings
  hrmExemptionsSettingsApprovals: '/hrm/exemptions/settings/approvals',

  // ----------------- attendance ----------------------------
  attendanceReportGenerate: '/attendance/reports/:type/generate-v2',
  attendanceReportDownload: '/attendance/reports/:type/download-v2',
  attendanceDevices: '/attendance/devices',
  attendanceDeviceTypes: '/attendance/devices/types',
  attendanceDeviceUsers: '/attendance/devices/users',
  attendanceUsersTransfer: `/attendance/devices/commands/users-transfer`,
  attendanceUsersBulkTransfer: `/attendance/devices/commands/users/bulk-transfer`,
  attendanceDeviceTransactions: '/attendance/devices/transactions',
  attendanceWorkshifts: '/attendance/shift/workshift',
  attendanceShiftTypes: '/attendance/shift/settings/shift-type',
  attendanceCalendar: '/attendance/shift/calendar',
  attendanceSchedules: '/attendance/shift/schedules-v2',
  attendanceWorkshiftAssignments: '/attendance/shift/workshift/assign-v2',
  attendanceRoster: '/attendance/shift/roster',
  attendanceSettings: '/attendance/settings',

  // ----------------------performance-----------------------------------
  performanceAppraisalGeneralSettings: '/hrm/appraisals/settings/general',
  performanceAppraisalGradingSettings: '/hrm/appraisals/settings/grades',
  performanceAppraisalAppraisers: '/hrm/appraisals/settings/appraisers',
  performanceAppraisalGroups: '/hrm/appraisals',
  performanceAppraisalArchives: '/hrm/appraisals/archives',
  initiatePerformanceAppraisal: '/hrm/appraisals/initiate',
  endPerformanceAppraisal: '/hrm/appraisals/end',
  myPerformanceAppraisals: '/hrm/appraisals/self-appraisables',
  appraiserPerformanceAppraisals: '/hrm/appraisals/appraiser-appraisables',
  performanceAppraisalApprovals: '/hrm/appraisals/approvals',
  performanceTrainings: '/hrm/trainings',
  performanceTrainingApproval: 'hrm/trainings/:id/approval',
  performanceTaskProjects: '/hrm/projects',
  updateProjectStatus: '/hrm/projects/update-project-status/:id',

  projectKanbanTaskStatus: '/hrm/projects/task-status',
  projectKanbanTasks: '/hrm/projects/tasks',
  feedbackSurveys: '/hrm/surveys',
  tasksByProjectId: '/hrm/projects/tasks/get-tasks-by-project',

  // -----------------------Recruitment-----------------------------------
  recruitmentEmailTemplates: '/hrm/recruitment/email-templates',
  recruitmentSettings: '/hrm/recruitment/settings',
  recruitmentTalentRequests: '/hrm/recruitment/job-requests',
  recruitmentJobPostings: '/hrm/recruitment/job-postings',
  recruitmentJobPostingsArchived: '/hrm/recruitment/job-postings/archives',

  // --------------------------payroll-----------------------------------
  verifyAccountNumber:
    '/payroll/payment-management/payments/verify-account-number',
}
