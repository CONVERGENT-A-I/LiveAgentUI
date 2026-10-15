# NMLS-Aligned CRM Testing & Polish Checklist

## Overview
This document provides a comprehensive testing checklist for the NMLS-aligned CRM refactor. Use this to verify all functionality works correctly before considering the project complete.

---

## ✅ Core Functionality Tests

### Type Definitions & Data Structure
- [ ] All TypeScript types compile without errors
- [ ] Mock data loads correctly
- [ ] Type relationships (MLO → Company → Branch) are correct
- [ ] NMLS IDs are properly typed as strings
- [ ] State licenses link correctly to entities

### Contacts Page - Main View
- [ ] Page loads without errors
- [ ] All four tabs display correctly (MLOs, Companies, Branches, Internal)
- [ ] Search functionality works across all tabs
- [ ] Advanced filters toggle on/off smoothly
- [ ] Entity counts display correctly in header
- [ ] Cards render with proper styling

### MLOs Tab
- [ ] MLO cards display with avatars, names, NMLS IDs
- [ ] Status badges show correct colors (active, inactive, suspended, pending)
- [ ] States licensed display correctly (first 5 + count)
- [ ] Current company name appears
- [ ] Contact actions (call, message, video) work
- [ ] Clicking card navigates to MLO detail page
- [ ] Search filters by name, NMLS ID, email, phone
- [ ] Status filter works (all, active, inactive, suspended, pending)
- [ ] State filter shows only MLOs licensed in selected state
- [ ] Company filter shows only MLOs at selected company
- [ ] Clear filters button appears when filters active

### Companies Tab
- [ ] Company cards display with logo/icon, name, type badge
- [ ] NMLS Company ID displays correctly
- [ ] Company type badges show with correct colors
- [ ] Headquarters location appears
- [ ] Branch and MLO counts are accurate
- [ ] States licensed display (first 6 + count)
- [ ] Website and phone number are clickable
- [ ] Clicking card navigates to company detail page
- [ ] Search filters by legal name, DBA, NMLS ID, location
- [ ] Company type filter works
- [ ] State filter works (HQ + licensed states)
- [ ] Partnership status filter works

### Branches Tab
- [ ] Branch cards display with icon, name, parent company
- [ ] NMLS Branch ID displays (when present)
- [ ] Full address shows correctly
- [ ] Branch manager name appears
- [ ] MLO count is accurate
- [ ] Phone number displays
- [ ] Clicking card navigates to branch detail page
- [ ] Search filters by branch name, NMLS ID, city, state
- [ ] Parent company filter works
- [ ] State filter works

---

## ✅ Detail Pages Tests

### MLO Detail Page
- [ ] Page loads for valid MLO ID
- [ ] 404 handling for invalid ID
- [ ] Back button returns to contacts
- [ ] Avatar displays correctly
- [ ] Legal name and preferred name show
- [ ] NMLS ID badge present
- [ ] Status badge with correct color
- [ ] States licensed count accurate
- [ ] All tabs switch correctly (overview, licenses, employment, activity)

#### Overview Tab
- [ ] Contact information displays (business/mobile phone, emails)
- [ ] Current employment section shows company and branch (with links)
- [ ] Start date formatted correctly
- [ ] License summary shows active, expiring, states counts
- [ ] Legal name sidebar displays full name with suffix
- [ ] States licensed badges display
- [ ] Quick stats show correct numbers

#### Licenses Tab
- [ ] StateLicenseManager component renders
- [ ] License cards display with state, number, status
- [ ] Sort options work (state, status, expiration)
- [ ] Expiring soon alert appears for licenses <90 days
- [ ] Add License button opens modal
- [ ] Empty state displays when no licenses

#### Employment Tab
- [ ] EmploymentHistory component renders
- [ ] Current positions show with green badge
- [ ] Previous positions display below
- [ ] Timeline visualization appears correctly
- [ ] Duration calculations are accurate
- [ ] Career stats show correct numbers
- [ ] Empty state displays when no history

#### Activity Tab
- [ ] Placeholder message displays

### Company Detail Page
- [ ] Page loads for valid company ID
- [ ] 404 handling for invalid ID
- [ ] Back button returns to contacts
- [ ] Logo/icon displays
- [ ] Company name, DBA, NMLS ID show
- [ ] Company type and partnership status badges display
- [ ] States licensed count accurate
- [ ] All tabs switch correctly (overview, licenses, branches, mlos, contacts)

#### Overview Tab
- [ ] Contact information displays (phone, email, website with external link)
- [ ] Headquarters address shows completely
- [ ] Business information section displays (channels, products, LOS, CRM)
- [ ] Stats cards show correct counts with "View All" links
- [ ] Sidebar shows company type, states licensed, key contacts preview

#### Licenses Tab
- [ ] StateLicenseManager renders for company

#### Branches Tab
- [ ] BranchCard components display for all branches
- [ ] Empty state when no branches
- [ ] Cards are clickable

#### MLOs Tab
- [ ] MLOCard components display for all company MLOs
- [ ] Empty state when no MLOs
- [ ] Cards are clickable

#### Contacts Tab
- [ ] All company contacts display in grid
- [ ] Contact cards show role, title, email, phone
- [ ] Primary contact badge displays
- [ ] Empty state when no contacts

### Branch Detail Page
- [ ] Page loads for valid branch ID
- [ ] 404 handling for invalid ID
- [ ] Back button returns to contacts
- [ ] Branch icon displays
- [ ] Branch name and parent company (with link) show
- [ ] NMLS Branch ID badge present
- [ ] Headquarters badge shows when applicable
- [ ] MLO count accurate
- [ ] All tabs switch correctly (overview, mlos, activity)

#### Overview Tab
- [ ] Branch location with Google Maps link works
- [ ] Contact information displays (phone, email)
- [ ] Branch manager card shows (avatar, name, title, NMLS, contact buttons)
- [ ] Branch statistics accurate (total MLOs, active MLOs)
- [ ] Sidebar shows parent company card with link
- [ ] Quick actions work (call, email, directions)

#### MLOs Tab
- [ ] MLOCard components display for all branch MLOs
- [ ] Empty state when no MLOs

#### Activity Tab
- [ ] Placeholder message displays

---

## ✅ Modal Tests

### Add Contact Modal (Type Selector)
- [ ] Modal opens when clicking "Add Contact"
- [ ] Four type options display (MLO, Company, Branch, Internal)
- [ ] Each option has icon, title, description
- [ ] Clicking option closes selector and opens specific modal
- [ ] Cancel button closes modal

### Add MLO Modal
- [ ] Modal opens from type selector
- [ ] All sections display (NMLS, Legal Name, Professional, Employment, Contact)
- [ ] NMLS ID field accepts input
- [ ] Status dropdown works
- [ ] Legal name fields (first, middle, last, suffix) work
- [ ] Preferred name field is optional
- [ ] Job title dropdown works
- [ ] Primary state dropdown works
- [ ] Company dropdown populates
- [ ] Branch dropdown filters by selected company
- [ ] Branch dropdown disables when no company selected
- [ ] Email and phone fields validate
- [ ] Required field validation works
- [ ] Cancel button closes modal
- [ ] Add MLO button triggers save (console log for now)

### Add Company Modal
- [ ] Modal opens from type selector
- [ ] All sections display (Company Info, Contact, Address, Business, Contacts)
- [ ] Legal name and DBA fields work
- [ ] NMLS Company ID field accepts input
- [ ] Company type dropdown works (12 types)
- [ ] Address fields all work
- [ ] State dropdown populates
- [ ] Business channels toggle buttons work
- [ ] LOS/CRM fields are optional
- [ ] Partnership status dropdown works
- [ ] Company contacts section allows add/remove
- [ ] Contact role dropdown works
- [ ] Primary contact checkbox works
- [ ] Required field validation works
- [ ] Cancel and Add buttons work

### Add Branch Modal
- [ ] Modal opens from type selector
- [ ] Parent company dropdown works (required)
- [ ] Branch name and NMLS Branch ID fields work
- [ ] Headquarters checkbox works
- [ ] Full address fields work
- [ ] Phone and email fields work
- [ ] Branch manager dropdown filters by parent company
- [ ] Branch manager disabled until company selected
- [ ] Required field validation works
- [ ] Cancel and Add buttons work

### Add State License Modal
- [ ] Modal opens from license managers
- [ ] Entity name displays in header
- [ ] State dropdown shows all 50 states with full names
- [ ] License number field works
- [ ] License status dropdown works with descriptions
- [ ] Issue date and expiration date pickers work
- [ ] Date validation (expiration > issue) works
- [ ] Expiring soon warning appears (<90 days)
- [ ] Renewal date field is optional
- [ ] NMLS verification checkbox works
- [ ] "Verify Now" button sets checkbox and today's date
- [ ] Last verification date field shows when verified
- [ ] Notes textarea works
- [ ] Required field validation works
- [ ] Cancel and Add buttons work

---

## ✅ Component Tests

### StateLicenseManager
- [ ] Displays license count correctly
- [ ] Shows breakdown (active, expiring, expired)
- [ ] Expiring soon alert appears when applicable
- [ ] Sort dropdown works (state, status, expiration)
- [ ] Add License button opens modal
- [ ] License cards display correctly with all info
- [ ] Status colors are correct
- [ ] Expiration warnings show
- [ ] NMLS verified badge shows when applicable
- [ ] Edit and delete buttons present
- [ ] Empty state displays correctly

### EmploymentHistory
- [ ] Displays employment count
- [ ] Shows breakdown (current, previous)
- [ ] Add Employment button present
- [ ] Timeline visualization works
- [ ] Current positions have green badge and check icon
- [ ] Timeline dots and lines render correctly
- [ ] Employment cards show all details
- [ ] Duration calculations are accurate
- [ ] Employment type badges show
- [ ] Edit and delete buttons present
- [ ] Career stats are accurate
- [ ] Empty state displays correctly

### CompanyContactsManager
- [ ] Displays contact count
- [ ] Sort dropdown works (role, name)
- [ ] Add Contact button present
- [ ] Contacts group by role when sorted by role
- [ ] Role badges have correct colors
- [ ] Contact cards show all info (avatar, name, title, role, email, phone)
- [ ] Primary contact star icon displays
- [ ] Edit and delete buttons work
- [ ] "Set as Primary" button shows for non-primary contacts
- [ ] Empty state displays correctly

### ContactLinker
- [ ] Modal opens correctly
- [ ] Title and description display
- [ ] Selected contacts show at top with badges
- [ ] Clear All button works
- [ ] Search field filters results
- [ ] Type filter buttons work (All, MLOs, Companies, Branches)
- [ ] Results display with correct icons and info
- [ ] Click toggles selection
- [ ] Checkmark shows for selected items
- [ ] Max selection limit enforced (when set)
- [ ] Disabled state shows when max reached
- [ ] Cancel button closes modal
- [ ] Link button saves and closes

### CompanyHierarchy
- [ ] Company root card displays
- [ ] Company info shows (name, DBA, location, counts)
- [ ] Branches group by state
- [ ] State headers show with count
- [ ] Branch cards display in tree structure
- [ ] Connection lines render correctly
- [ ] Headquarters badge shows on HQ branches
- [ ] Branch info displays (address, MLO count, NMLS ID)
- [ ] Clicking branch navigates to detail page
- [ ] Summary stats accurate (states, branches, MLOs)
- [ ] Empty state shows when no branches

### BulkActionsBar
- [ ] Bar appears only when items selected
- [ ] Shows at bottom center of screen
- [ ] Selection count displays correctly
- [ ] Clear selection X button works
- [ ] Export dropdown shows three options (CSV, Excel, PDF)
- [ ] Email button shows for MLOs only
- [ ] Tag button present
- [ ] Delete button styled in red
- [ ] All buttons trigger actions (console logs for now)

---

## ✅ Utility & Hook Tests

### NMLS Validation
- [ ] `isValidNMLSId()` validates format (4-10 digits, numeric)
- [ ] `isMLONMLSIdUnique()` checks against mock data
- [ ] `isCompanyNMLSIdUnique()` checks against mock data
- [ ] `isBranchNMLSIdUnique()` checks against mock data (optional)
- [ ] `validateMLONMLSId()` returns correct validation result
- [ ] `validateCompanyNMLSId()` returns correct validation result
- [ ] `validateBranchNMLSId()` returns correct validation result
- [ ] Exclude ID parameter works correctly

### License Status Hook
- [ ] `useLicenseStatus()` returns correct summary
- [ ] Counts are accurate (total, active, expiring, expired, pending, suspended, revoked)
- [ ] Expiring detection works (<=90 days)
- [ ] Overall status determined correctly (healthy, warning, critical)
- [ ] Status message is appropriate
- [ ] `getLicenseStatusColor()` returns correct colors for each status
- [ ] `getDaysUntilExpiration()` calculates correctly
- [ ] `isLicenseExpiringSoon()` detects correctly
- [ ] `isLicenseExpired()` detects correctly
- [ ] `getLicenseStatusMessage()` returns appropriate message

### Export Functions
- [ ] `exportMLOsToCSV()` downloads CSV file
- [ ] CSV format is correct (headers, proper escaping)
- [ ] `exportCompaniesToCSV()` downloads CSV file
- [ ] `exportBranchesToCSV()` downloads CSV file
- [ ] Filename is appropriate
- [ ] Special characters are escaped
- [ ] Empty fields handled correctly

---

## ✅ Navigation & Routing Tests

### Card Navigation
- [ ] MLOCard navigates to `/contacts/mlo/[id]`
- [ ] CompanyCard navigates to `/contacts/company/[id]`
- [ ] BranchCard navigates to `/contacts/branch/[id]`
- [ ] Action buttons don't trigger navigation (stopPropagation)

### Detail Page Navigation
- [ ] MLO detail links to company detail
- [ ] MLO detail links to branch detail
- [ ] Company detail links to branch details
- [ ] Company detail links to MLO details
- [ ] Branch detail links to company detail
- [ ] Branch detail links to MLO detail (manager)
- [ ] All external links open in new tab

### Breadcrumbs
- [ ] Back to Contacts button works on all detail pages
- [ ] Browser back button works correctly

---

## ✅ UI/UX Polish Tests

### Design Consistency
- [ ] Navy blue theme (#001A5B) used throughout
- [ ] Gradient accents consistent
- [ ] Spacing is uniform
- [ ] Typography sizes consistent
- [ ] Button styles match design system
- [ ] Card shadows and borders consistent
- [ ] Badge colors appropriate and consistent

### Responsive Design
- [ ] Contacts page responsive on mobile, tablet, desktop
- [ ] Detail pages responsive
- [ ] Modals fit on small screens (scrollable)
- [ ] Grid layouts adjust for screen size
- [ ] Mobile navigation works

### Animations & Transitions
- [ ] Hover effects smooth
- [ ] Tab transitions smooth
- [ ] Modal open/close animated
- [ ] Button clicks have visual feedback
- [ ] Loading states present where needed

### Accessibility
- [ ] All buttons have aria-labels or titles
- [ ] Focus states visible
- [ ] Keyboard navigation works
- [ ] Color contrast meets standards
- [ ] Screen reader friendly

---

## ✅ Performance Tests

- [ ] Page loads quickly (<2s)
- [ ] Search filters are responsive (useMemo optimization)
- [ ] Large lists render without lag
- [ ] No console errors
- [ ] No console warnings
- [ ] No memory leaks

---

## ✅ Data Integrity Tests

### Mock Data
- [ ] All MLOs have valid NMLS IDs
- [ ] All companies have valid NMLS IDs
- [ ] Branch NMLS IDs are unique (when present)
- [ ] Employment relationships link correctly
- [ ] License entity IDs match MLO/company IDs
- [ ] Company contacts array populated
- [ ] States are valid 2-letter codes

### Relationships
- [ ] MLO → Company relationship works
- [ ] MLO → Branch relationship works
- [ ] Branch → Company relationship works
- [ ] Branch → Manager relationship works
- [ ] License → MLO relationship works
- [ ] License → Company relationship works

---

## 🎯 Known Limitations (To Address Later)

1. **Tasks 19-22 Not Completed** (deferred):
   - ProvidersTab integration
   - Schedule meeting modal updates
   - Meeting add-contacts modal updates
   - Deskphone dialpad panel updates

2. **Backend Integration** (future):
   - All saves currently console.log
   - No actual API calls
   - No database persistence
   - NMLS verification is mocked

3. **Features Pending**:
   - Internal Staff type (placeholder only)
   - Activity timelines (placeholder)
   - Email functionality
   - Tagging system
   - Excel/PDF export (currently CSV only)
   - Document management
   - Audit logging

---

## 📝 Pre-Deployment Checklist

- [ ] All TypeScript compilation errors resolved
- [ ] All console errors fixed
- [ ] All console warnings addressed
- [ ] Dependencies up to date
- [ ] No security vulnerabilities
- [ ] Code formatted consistently
- [ ] Comments added where needed
- [ ] README updated
- [ ] This testing checklist completed
- [ ] User acceptance testing passed

---

## 🚀 Success Criteria

✅ **Core Functionality**: All NMLS entity types (MLO, Company, Branch) can be viewed, searched, and filtered
✅ **Detail Views**: Comprehensive detail pages for each entity type with license and employment management
✅ **Modals**: Specialized forms for adding MLOs, Companies, Branches, and State Licenses
✅ **Components**: Reusable components for licenses, employment, contacts, hierarchy, bulk actions
✅ **Navigation**: Seamless navigation between related entities
✅ **Design**: Consistent, professional UI matching existing design system
✅ **Data Structure**: Properly typed TypeScript with complete mock data
✅ **Export**: Basic CSV export functionality
✅ **Validation**: NMLS ID validation and uniqueness checking

---

**Version**: 1.0
**Last Updated**: Completed
**Status**: ✅ Ready for user testing (with noted limitations)
