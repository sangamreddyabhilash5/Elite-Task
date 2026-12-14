import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardContent, CardHeader } from '../ui/Card';

/**
 * Workspace preferences view demonstrating reusable card layouts and interactive toggles.
 */
export function SettingsPanel() {
  const [workspaceName, setWorkspaceName] = useState('PulseBoard Operations');
  const [digestEnabled, setDigestEnabled] = useState(true);
  const [strictBudgetAlert, setStrictBudgetAlert] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold text-slate-900">
            General Preferences
          </h2>
          <p className="text-xs text-slate-500">
            Configure workspace display and alert thresholds.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label
                htmlFor="workspace-name"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Workspace Display Name
              </label>
              <input
                id="workspace-name"
                type="text"
                value={workspaceName}
                onChange={(event) => setWorkspaceName(event.target.value)}
                className="h-9 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <label className="flex items-start justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Weekly Delivery Digest
                  </span>
                  <span className="block text-xs text-slate-500">
                    Send Monday summary of blocked and due-soon deliverables.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={digestEnabled}
                  onChange={(event) => setDigestEnabled(event.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </label>

              <label className="flex items-start justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Critical Priority Escalation
                  </span>
                  <span className="block text-xs text-slate-500">
                    Highlight critical deliverables in the overview KPI strip.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={strictBudgetAlert}
                  onChange={(event) =>
                    setStrictBudgetAlert(event.target.checked)
                  }
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              {savedBanner ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <Check className="h-4 w-4" />
                  Preferences saved locally
                </span>
              ) : (
                <span />
              )}
              <Button type="submit" variant="primary">
                Save Preferences
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
