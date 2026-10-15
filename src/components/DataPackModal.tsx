import React, { useState } from 'react';
import { parseCSV } from '../utils/csvParser';
import { UploadCloud, FileText, CheckCircle2, X, AlertCircle } from 'lucide-react';

interface DataPackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataLoaded: (summary: string) => void;
}

export const DataPackModal: React.FC<DataPackModalProps> = ({ isOpen, onClose, onDataLoaded }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [parsedCount, setParsedCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const rows = parseCSV(text);
        setParsedCount(rows.length);
        onDataLoaded(`Successfully ingested ${rows.length} records from ${file.name}`);
      } catch (err) {
        setError('Failed to parse CSV file format. Please ensure valid comma-separated headers.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-6">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <UploadCloud className="w-6 h-6 text-red-700" />
            <h3 className="text-lg font-bold text-slate-900">Official Data Pack & CSV Loader</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 font-semibold">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-xs text-slate-600">
            Upload official Emirates P2P CSV datasets (`p2p_event_log.csv`, `requests.csv`, `org_positions.csv`, `test_set_requests.csv`) to update process mining analytics and test set predictions.
          </p>

          <label className="border-2 border-dashed border-slate-300 hover:border-red-700 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer bg-slate-50 transition-colors group">
            <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-red-700 mb-2 transition-colors" />
            <span className="text-sm font-semibold text-slate-800">Choose CSV File to Upload</span>
            <span className="text-xs text-slate-400 mt-1">UTF-8 Encoded Comma-Separated Values</span>
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>

          {fileName && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-red-700" />
                <span className="font-bold text-slate-900">{fileName}</span>
              </div>
              {parsedCount !== null && (
                <span className="font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  {parsedCount} Records Parsed
                </span>
              )}
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 text-red-800 rounded-xl text-xs flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-semibold shadow transition-all"
          >
            Done & Apply
          </button>
        </div>

      </div>
    </div>
  );
};
