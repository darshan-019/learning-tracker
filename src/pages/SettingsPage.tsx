import { useRef, useState } from 'react';
import { Download, Moon, RotateCcw, Sun, Trash2, Upload } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { useConfirm } from '../components/ConfirmProvider';
import { Field, PageHeader } from '../components/ui';
import { exportJSON, parseBackup, storageSizeKB } from '../services/storage';
import { download } from '../utils/text';
import { isValidDateStr, todayStr } from '../utils/dates';

export default function SettingsPage() {
  const { data, updateSettings, replaceAll, resetToSample, eraseAll } = useStore();
  const confirm = useConfirm();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const doExport = () => {
    download(`learning-tracker-backup-${todayStr()}.json`, exportJSON(data));
    setMessage({ type: 'ok', text: 'Backup downloaded.' });
  };

  const doImport = async (file: File) => {
    const result = parseBackup(await file.text());
    if (!result.ok) {
      setMessage({ type: 'error', text: result.error });
      return;
    }
    const d = result.data;
    const ok = await confirm({
      title: 'Replace all data?',
      message: `This will replace everything currently saved with the backup: ${d.subjects.length} subjects, ${d.topics.length} topics, ${d.tools.length} tools, ${d.logs.length} study logs. Consider exporting your current data first.`,
      confirmLabel: 'Import and replace',
    });
    if (!ok) return;
    replaceAll(d);
    setMessage({ type: 'ok', text: `Imported ${d.subjects.length} subjects and ${d.topics.length} topics.` });
  };

  const reset = async () => {
    const ok = await confirm({
      title: 'Reset to sample roadmap?',
      message: 'All your progress, notes, logs and edits will be replaced by the original 18-subject roadmap. This cannot be undone.',
      confirmLabel: 'Reset everything',
    });
    if (ok) {
      resetToSample();
      setMessage({ type: 'ok', text: 'Sample roadmap restored.' });
    }
  };

  const erase = async () => {
    const ok = await confirm({
      title: 'Delete all data?',
      message: 'Every subject, topic, tool, note and study log will be permanently deleted. Export a backup first if you might need it.',
      confirmLabel: 'Delete everything',
    });
    if (ok) {
      eraseAll();
      setMessage({ type: 'ok', text: 'All data deleted.' });
    }
  };

  const dark = data.settings.theme === 'dark';

  return (
    <>
      <PageHeader title="Settings" />

      <section className="card">
        <h3>Appearance</h3>
        <div className="inline-gap">
          <button className={`btn${!dark ? ' btn-primary' : ''}`} onClick={() => updateSettings({ theme: 'light' })}>
            <Sun size={16} /> Light
          </button>
          <button className={`btn${dark ? ' btn-primary' : ''}`} onClick={() => updateSettings({ theme: 'dark' })}>
            <Moon size={16} /> Dark
          </button>
        </div>
      </section>

      <section className="card">
        <h3>Roadmap start date</h3>
        <p className="muted small">Day 1 of your roadmap falls on this date. Today's tasks on the dashboard are based on it.</p>
        <Field label="Start date">
          <input
            className="input narrow"
            type="date"
            value={data.settings.roadmapStartDate}
            onChange={(e) => isValidDateStr(e.target.value) && updateSettings({ roadmapStartDate: e.target.value })}
          />
        </Field>
      </section>

      <section className="card">
        <h3>Backup and restore</h3>
        <p className="muted small">
          Everything is stored only in this browser ({storageSizeKB()} KB used). Export a JSON backup regularly, especially before clearing browser data.
        </p>
        <div className="inline-gap wrap">
          <button className="btn btn-primary" onClick={doExport}>
            <Download size={16} /> Export JSON
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Import JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void doImport(f);
              e.target.value = '';
            }}
          />
        </div>
        {message && <p className={message.type === 'ok' ? 'form-ok' : 'form-error'}>{message.text}</p>}
      </section>

      <section className="card">
        <h3>Danger zone</h3>
        <div className="inline-gap wrap">
          <button className="btn btn-danger-outline" onClick={reset}>
            <RotateCcw size={16} /> Reset to sample roadmap
          </button>
          <button className="btn btn-danger-outline" onClick={erase}>
            <Trash2 size={16} /> Delete all data
          </button>
        </div>
      </section>
    </>
  );
}
