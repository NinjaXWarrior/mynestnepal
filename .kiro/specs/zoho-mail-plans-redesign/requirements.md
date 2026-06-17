# Requirements Document

## Introduction

The Zoho Mail Plans component requires a redesign to match the sophisticated design pattern of the Zoho CRM HostingPlans component. Currently, the Plans component is basic with minimal styling, lacking the enhanced user interaction patterns and visual hierarchy found in the CRM component. The redesign will improve user experience, visual appeal, and functionality while maintaining Zoho Mail-specific branding.

## Glossary

- **Plans_Component**: The React component displaying Zoho Mail pricing plans
- **Billing_Cycle_Selector**: UI component allowing users to choose between annual, monthly, or other billing periods
- **Tabbed_Interface**: Navigation system with clickable tabs to switch between different plan categories
- **Plan_Card**: Individual card component displaying a single mail plan's details
- **Price_Fetcher**: Functionality that retrieves pricing data from the WHMCS JSON data source
- **Feature_List**: Display of plan features using checkmarks and formatted text
- **Savings_Calculator**: Logic that calculates and displays savings percentage for different billing cycles
- **Buy_Link**: URL generation logic for plan purchase links with appropriate query parameters
- **UI_Responsiveness**: Component behavior across different screen sizes and devices

## Requirements

### Requirement 1: Tabbed Interface Implementation

**User Story:** As a user, I want to switch between different Zoho Mail plan categories using tabs, so that I can easily find the specific type of email solution I need.

#### Acceptance Criteria

1. THE Tabbed_Interface SHALL provide two tabs: "Mail Plans" and "Email Add-ons"
2. WHEN a user clicks the "Mail Plans" tab, THE Plans_Component SHALL display the core mail plans (Mail Lite 5GB, Mail Lite 10GB, Mail Premium 50GB)
3. WHEN a user clicks the "Email Add-ons" tab, THE Plans_Component SHALL display additional email-related products or services
4. THE active tab SHALL be visually distinct with Zoho Mail branding colors (blue accent)
5. THE tab container SHALL have rounded corners and white background matching the CRM HostingPlans pattern

### Requirement 2: Enhanced Billing Cycle Selector

**User Story:** As a user, I want to see clear billing cycle options with visible savings information, so that I can make informed purchasing decisions.

#### Acceptance Criteria

1. THE Billing_Cycle_Selector SHALL display options for "Annually" and "Monthly" billing cycles
2. WHEN "Annually" is selected, THE Billing_Cycle_Selector SHALL display "Save 25%" indicator
3. WHEN "Monthly" is selected, THE Billing_Cycle_Selector SHALL display "No Savings" indicator
4. THE Billing_Cycle_Selector SHALL have a toggle-style UI with rounded switch buttons matching the CRM pattern
5. THE selected billing cycle SHALL have blue background with white text using Zoho Mail branding colors
6. THE Billing_Cycle_Selector SHALL update all displayed prices immediately when the selection changes

### Requirement 3: Modern Plan Card Design

**User Story:** As a user, I want to view mail plans in visually appealing cards with proper hierarchy, so that I can quickly compare features and pricing.

#### Acceptance Criteria

1. THE Plan_Card SHALL have a white background with rounded corners (16px radius)
2. THE Plan_Card SHALL have proper spacing and padding following the CRM HostingPlans pattern
3. THE Plan_Card SHALL display plan title, description, pricing, and features in a clear hierarchy
4. THE Plan_Card SHALL use Zoho Mail branding colors for accents and highlights
5. THE Plan_Card SHALL maintain consistent styling across all three plans
6. THE Plan_Card SHALL have a prominent "Buy Now" button with appropriate hover states
7. THE Plan_Card SHALL display savings information when applicable

### Requirement 4: Price Data Integration

**User Story:** As a business owner, I want accurate, up-to-date pricing from the WHMCS system, so that customers see correct prices.

#### Acceptance Criteria

1. WHEN the Plans_Component mounts, THE Price_Fetcher SHALL retrieve pricing data from the WHMCS JSON file at "/data/whmcs.json"
2. WHEN pricing data is retrieved, THE Price_Fetcher SHALL extract NPR currency prices for products with slugs "zoho-mail-lite", "mail-lite-10-gb", and "zoho-mail-premium"
3. IF prices are successfully extracted, THEN THE Price_Fetcher SHALL validate that all prices are positive values greater than 0
4. IF prices pass validation, THEN THE Price_Fetcher SHALL store monthly and annual pricing for each plan in the structure: {"mail-lite-5": {annually: X, triennially: Y}, "mail-lite-10": {annually: X, triennially: Y}, "mail-premium": {annually: X, triennially: Y}}
5. WHERE billing cycle is "annually" or "triennially", WHEN the billing cycle changes, THE Price_Fetcher SHALL update displayed prices using the stored prices for the selected billing cycle
6. IF price data is unavailable due to file not found, network error, missing products, JSON parse error, or validation failure, THEN THE Plans_Component SHALL display placeholder text "Price unavailable" and log an error with timestamp and error details

### Requirement 5: Feature Display Enhancement

**User Story:** As a user, I want to clearly see what features are included in each plan, so that I can make an informed comparison.

#### Acceptance Criteria

1. THE Feature_List SHALL display plan features using checkmark icons (green checkmarks)
2. THE Feature_List SHALL use consistent formatting for feature descriptions
3. THE Feature_List SHALL highlight premium features with a light green background (bg-[#BBFFAA])
4. THE Feature_List SHALL include visual dividers between feature categories
5. THE Feature_List SHALL maintain proper spacing and typography
6. THE Feature_List SHALL support HTML formatting for bold text in feature descriptions

### Requirement 6: Purchase Link Generation

**User Story:** As a user, I want to purchase plans with correct billing cycle parameters, so that I get the right pricing at checkout.

#### Acceptance Criteria

1. WHEN a user clicks "Buy Now", THE Buy_Link SHALL redirect to the correct WHMCS purchase URL
2. THE Buy_Link SHALL include the appropriate billingcycle parameter (annually/monthly)
3. THE Buy_Link SHALL use the correct product slug for each plan
4. THE Buy_Link SHALL maintain all existing URL parameters and structure
5. THE Buy_Link SHALL open in a new browser tab

### Requirement 7: Responsive Design Implementation

**User Story:** As a mobile user, I want the plans component to work well on my device, so that I can browse and purchase on any screen size.

#### Acceptance Criteria

1. THE UI_Responsiveness SHALL adapt to mobile screen sizes (320px+)
2. THE Tabbed_Interface SHALL stack vertically on mobile devices
3. THE Billing_Cycle_Selector SHALL remain accessible on touch devices
4. THE Plan_Card SHALL have appropriate horizontal scrolling on mobile if needed
5. THE Feature_List SHALL remain readable on all screen sizes
6. THE component SHALL maintain proper spacing and proportions across breakpoints

### Requirement 8: Code Quality Improvements

**User Story:** As a developer, I want clean, maintainable code, so that future updates are easier to implement.

#### Acceptance Criteria

1. THE Plans_Component SHALL remove unused imports (dmsansfont, poppinsfont)
2. THE Plans_Component SHALL fix the unused setBillingCycle state variable
3. THE Plans_Component SHALL use proper Tailwind CSS class names (e.g., min-h-px instead of min-h-[1px])
4. THE Plans_Component SHALL improve accessibility with proper ARIA labels
5. THE Plans_Component SHALL follow consistent code formatting patterns
6. THE Plans_Component SHALL maintain separation of concerns between UI and logic

### Requirement 9: Visual Consistency with CRM Pattern

**User Story:** As a designer, I want the Zoho Mail plans to match the CRM visual pattern while keeping Mail-specific branding, so that the site maintains design consistency.

#### Acceptance Criteria

1. THE Plans_Component SHALL use the same rounded container design (rounded-2xl)
2. THE Plans_Component SHALL implement the same tab styling with rounded-top corners
3. THE Plans_Component SHALL use similar spacing and margin patterns
4. THE Plans_Component SHALL maintain Zoho Mail branding colors (#2E6BC3 blue accent)
5. THE Plans_Component SHALL implement the same visual hierarchy for plan information
6. THE Plans_Component SHALL include the same hover and interaction states

