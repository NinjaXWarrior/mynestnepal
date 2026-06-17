# Design Document

## Introduction

This document outlines the technical design for optimizing the HostingPlans component. The optimization focuses on code organization, performance improvements, and maintainability while preserving all existing functionality.

## Technical Architecture

### Current Architecture Issues
1. **Monolithic Component**: HostingPlans.jsx contains 500+ lines mixing UI, logic, and data fetching
2. **Duplicated Logic**: Billing cycle toggle logic is embedded in multiple places
3. **Unused Code**: Pagination logic and related state variables are unused
4. **Performance Issues**: Data fetching with useMemo and complex state updates
5. **Poor Separation of Concerns**: Mixed UI rendering, data transformation, and state management

### Proposed Architecture
```
src/app/(zoho)/zoho-crm/component/
├── HostingPlans.jsx (refactored main component)
├── BillingCycleToggle.jsx (extracted reusable component)
├── SectionToggle.jsx (extracted reusable component)
├── Additional.jsx (existing, unchanged)
└── utils/
    ├── usePricingData.js (custom hook for data fetching)
    ├── planData.js (constants for plan features)
    └── HostingPlans.utils.js (utility functions)
```

## Component Design

### BillingCycleToggle Component
```jsx
// Props Interface
interface BillingCycleToggleProps {
  billingCycle: 'annually' | 'triennially';
  onBillingCycleChange: (cycle: string) => void;
  showSavingsText?: boolean;
  className?: string;
  hideWhen?: boolean; // Condition to hide the toggle
}

// Key Features:
// 1. Reusable toggle with consistent styling
// 2. Integration with BillingCycleContext
// 3. Conditional rendering based on props
// 4. Accessibility support
```

### SectionToggle Component
```jsx
// Props Interface
interface SectionToggleProps {
  activeSection: 'plans' | 'additional';
  onSectionChange: (section: string) => void;
  sections: Array<{
    id: string;
    label: string;
    icon?: React.ReactNode;
  }>;
  className?: string;
}

// Key Features:
// 1. Configurable sections via props
// 2. Visual indicator for active section
// 3. Hover and focus states
// 4. Keyboard navigation support
```

### usePricingData Custom Hook
```javascript
// Hook Interface
interface UsePricingDataReturn {
  pricing: PricingData;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

interface PricingData {
  [planSlug: string]: {
    monthly: number;
    annually: number;
    triennially: number;
  };
}

// Key Features:
// 1. Centralized data fetching logic
// 2. Error and loading state management
// 3. Caching mechanism
// 4. Transform raw data to structured format
```

## Data Flow

### Current Flow
1. Component mounts → useMemo fetches pricing data
2. State updates trigger multiple re-renders
3. Billing cycle changes trigger price recalculations
4. Section changes trigger conditional rendering

### Optimized Flow
1. Component mounts → usePricingData hook fetches data
2. BillingCycleToggle manages its own UI state
3. SectionToggle manages section switching
4. HostingPlans orchestrates child components
5. Data flows through props and context

## State Management

### Current State Issues
- Multiple useState hooks with complex dependencies
- Unused state variables (pageCount, activeIndex)
- State updates in useMemo causing performance issues
- Mixed local and global state (BillingCycleContext)

### Optimized State Structure
```javascript
// HostingPlans component state
const [activeSection, setActiveSection] = useState('plans');
const { billingCycle, setBillingCycle } = useBillingCycle();
const { pricing, loading, error } = usePricingData();

// BillingCycleToggle manages its own visual state internally
// SectionToggle manages its own visual state internally
```

## Performance Optimizations

### Data Fetching Optimization
**Current Issue**: useMemo with side effects
```javascript
// ❌ Current problematic pattern
useMemo(() => {
  const getPrices = async () => {
    // Async operation with setState calls
  };
  getPrices();
}, []);
```

**Optimized Solution**: Custom hook with useEffect
```javascript
// ✅ Optimized pattern
const usePricingData = () => {
  const [pricing, setPricing] = useState(initialPricing);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPricing = async () => {
      setLoading(true);
      try {
        const data = await fetchPricingData();
        setPricing(transformPricingData(data));
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPricing();
  }, []);

  return { pricing, loading, error };
};
```

### Component Optimization
1. **React.memo**: For BillingCycleToggle and SectionToggle to prevent unnecessary re-renders
2. **useCallback**: For event handlers passed to child components
3. **Code Splitting**: Lazy load AdditionalPurchases component if needed
4. **Bundle Size**: Remove unused imports and dependencies

## Error Handling Design

### Pricing Data Errors
```javascript
// Fallback pricing data
const fallbackPricing = {
  'zoho-crm-standard': { monthly: 0, annually: 0, triennially: 0 },
  'zoho-crm-professional': { monthly: 0, annually: 0, triennially: 0 },
  'zoho-crm-enterprise': { monthly: 0, annually: 0, triennially: 0 },
  'zoho-crm-ultimate': { monthly: 0, annually: 0, triennially: 0 },
};

// Error state UI
if (error) {
  return <PricingErrorFallback />;
}
```

### Component Error Boundaries
```javascript
// Error boundary for pricing section
const PricingSection = () => {
  const { pricing, error } = usePricingData();
  
  if (error) {
    return (
      <div className="pricing-error">
        <p>Unable to load pricing data</p>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }
  
  return <PlanCards pricing={pricing} />;
};
```

## Accessibility Improvements

### BillingCycleToggle Accessibility
```jsx
<div
  role="radiogroup"
  aria-label="Select billing cycle"
  className="billing-cycle-toggle"
>
  <button
    role="radio"
    aria-checked={billingCycle === 'annually'}
    onClick={() => onBillingCycleChange('annually')}
  >
    Annually
  </button>
  <button
    role="radio"
    aria-checked={billingCycle === 'triennially'}
    onClick={() => onBillingCycleChange('triennially')}
  >
    Tri-Annually
  </button>
</div>
```

### SectionToggle Accessibility
```jsx
<div role="tablist" aria-label="Plan sections">
  <button
    role="tab"
    aria-selected={activeSection === 'plans'}
    aria-controls="plans-panel"
    onClick={() => onSectionChange('plans')}
  >
    Email & Collaboration Suite
  </button>
  <button
    role="tab"
    aria-selected={activeSection === 'additional'}
    aria-controls="additional-panel"
    onClick={() => onSectionChange('additional')}
  >
    Additional Purchase
  </button>
</div>
```

## Testing Strategy

### Unit Tests
1. **BillingCycleToggle**: Test state changes, accessibility, and styling
2. **SectionToggle**: Test tab switching, accessibility, and visual states
3. **usePricingData**: Test data fetching, error handling, and caching

### Integration Tests
1. **HostingPlans Integration**: Test component composition and data flow
2. **Billing Cycle Integration**: Test price updates when billing cycle changes
3. **Section Switching**: Test conditional rendering of plans vs additional purchases

### Property-Based Tests
Based on prework analysis, the following requirements are suitable for property-based testing:

1. **Requirement 1.3 (Clean Up Unused Code)**: Verify behavior preservation
2. **Requirement 1.4 (Optimize Data Fetching)**: Test data transformation properties
3. **Requirement 1.7 (Maintain Feature Parity)**: Test all state combinations
4. **Requirement 1.8 (Error Handling)**: Test edge case generation

## Migration Strategy

### Phase 1: Extract Components
1. Create BillingCycleToggle component
2. Create SectionToggle component
3. Create usePricingData custom hook

### Phase 2: Refactor HostingPlans
1. Replace inline toggle with BillingCycleToggle
2. Replace section buttons with SectionToggle
3. Replace data fetching with usePricingData
4. Remove unused code

### Phase 3: Organize Files
1. Move constants to planData.js
2. Move utilities to HostingPlans.utils.js
3. Organize imports and exports

### Phase 4: Testing and Validation
1. Write comprehensive tests
2. Verify visual regression
3. Performance benchmarking
4. Accessibility audit

## Dependencies and Constraints

### External Dependencies
1. **BillingCycleContext**: Must maintain compatibility
2. **EachPlans Component**: Must maintain existing props interface
3. **WHMCS JSON Data**: Must maintain data structure compatibility
4. **Next.js Framework**: Must follow Next.js best practices

### Technical Constraints
1. **React 18+**: Must use React hooks appropriately
2. **TypeScript**: Should add proper type definitions
3. **Tailwind CSS**: Must maintain existing styling
4. **Performance**: Must not degrade current performance

## Success Criteria

### Functional Success Criteria
1. All four Zoho CRM plans display correctly
2. Billing cycle switching updates prices correctly
3. Section switching works as expected
4. All buy links function correctly
5. Pricing data loads and displays correctly

### Non-Functional Success Criteria
1. Code is more maintainable and readable
2. Bundle size is reduced or maintained
3. Performance metrics are improved or maintained
4. Accessibility score is maintained or improved
5. Test coverage meets or exceeds current levels

## Rollback Plan

If issues are discovered after deployment:
1. **Hotfix**: Revert to previous HostingPlans.jsx version
2. **Feature Flag**: Use feature flag to toggle between old and new implementations
3. **A/B Testing**: Gradually roll out to percentage of users

## Future Considerations

### Potential Enhancements
1. **TypeScript Migration**: Add full TypeScript support
2. **Internationalization**: Support multiple languages and currencies
3. **Real-time Pricing**: Implement WebSocket for live pricing updates
4. **Analytics Integration**: Track user interactions with plans
5. **A/B Testing Framework**: Test different pricing displays

### Scalability Considerations
1. **Dynamic Plan Loading**: Load plans from API instead of hardcoded
2. **Component Library**: Extract to shared component library
3. **Theme Support**: Support different visual themes
4. **Plugin Architecture**: Allow additional purchase plugins

