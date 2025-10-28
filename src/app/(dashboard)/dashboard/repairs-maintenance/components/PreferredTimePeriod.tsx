'use client';

import * as React from 'react';
import { Checkbox } from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';   // optional helper for className merging

// -------------------------------------------------------------------
// Types
// -------------------------------------------------------------------
type TimeOptionKey =
  | 'morning'      // 8 a.m. – 12 p.m.
  | 'afternoon'    // 12 p.m. – 5 p.m.
  | 'evening'      // After 5 p.m.
  | 'other';

interface TimeOption {
  key: TimeOptionKey;
  label: string;
}

// -------------------------------------------------------------------
// Data
// -------------------------------------------------------------------
const options: TimeOption[] = [
  { key: 'morning',   label: 'Between 8 a.m. – 12 p.m.' },
  { key: 'afternoon', label: 'Between 12 p.m. – 5 p.m.' },
  { key: 'evening',   label: 'After 5 p.m.' },
  { key: 'other',     label: 'Other.' },
];

// -------------------------------------------------------------------
// Component
// -------------------------------------------------------------------
export default function PreferredTimePeriod() {
  const [selected, setSelected] = React.useState<TimeOptionKey[]>(['morning']);
  const [otherText, setOtherText] = React.useState('');

  // toggle a single option (radio-style, but you can change to multi-select)
  const toggle = (key: TimeOptionKey) => {
    if (selected.includes(key)) {
      setSelected(prev => prev.filter(k => k !== key));
    } else {
      setSelected([key]);               // <-- change to `prev => [...prev, key]` for multi
    }
  };

  const isOtherChecked = selected.includes('other');

  return (
    <div className="space-y-4 rounded-lg border border-gray-200 p-4">
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900">
        Preferred Time Period <span className="text-red-600">*</span>
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {options.map(({ key, label }) => {
          const checked = selected.includes(key);

          return (
            <div key={key} className="flex items-center">
              {/* ---- Checkbox ---- */}
              <Checkbox
                id={key}
                checked={checked}
                onCheckedChange={() => toggle(key)}
                className={cn(
                  // base
                  'peer relative flex h-5 w-5 shrink-0 items-center justify-center',
                  'rounded border-2 transition-colors',
                  // unchecked
                  'border-gray-300 bg-white data-[state=unchecked]:bg-white',
                  // checked
                  'data-[state=checked]:border-primary-500 data-[state=checked]:bg-primary-500',
                  // focus
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2'
                )}
              >
                <Checkbox className="flex items-center justify-center text-white">
                  <Check className="h-3.5 w-3.5" />
                </Checkbox>
              </Checkbox>

              {/* ---- Label ---- */}
              <label
                htmlFor={key}
                className={cn(
                  'ml-3 cursor-pointer select-none text-base font-medium',
                  checked ? 'text-primary-700' : 'text-gray-900'
                )}
              >
                {label}
              </label>

              {/* ---- “Other” input (only when checked) ---- */}
              {key === 'other' && isOtherChecked && (
                <input
                  type="text"
                  value={otherText}
                  onChange={e => setOtherText(e.target.value)}
                  placeholder="Specify time..."
                  className={cn(
                    'ml-8 mt-2 block w-full max-w-xs rounded-md border border-gray-300',
                    'px-3 py-1.5 text-sm focus:border-primary-500 focus:outline-none',
                    'focus:ring-2 focus:ring-primary-500 focus:ring-offset-1'
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}