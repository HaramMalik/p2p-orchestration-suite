import React, { useState } from 'react';
import { parseRFC4180CSV, serializeToCSV, downloadFile } from '../engine/csvParser';
import { CoreHRRecord, PayrollRecord, LearningRecord, AccessDirectoryRecord, DetectedIssue } from '../engine/types';
import { 
  UploadCloud, 
  Download, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Database,
  ArrowRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface Tab5DataPackUploaderProps {
  issues: DetectedIssue[];
  onUploadCustomData: (
    coreHR?: CoreHRRecord[],
    payroll?: PayrollRecord[],
    learning?: LearningRecord[],
    accessDirectory?: AccessDirectoryRecord[]
  ) => void;
  onExportJudgeCSV: () => void;
  onResetDatasets: () => void;
}

export const Tab5DataPackUploader: React.FC<Tab5DataPackUploaderProps> = ({
  issues,
  onUploadCustomData,
  onExportJudgeCSV,
  onResetDatasets
}) => {
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; type: string; recordCount: number }[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, fileType: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const records = parseRFC4180CSV(text);

        if (fileType === 'core_hr') {
          onUploadCustomData(records as unknown as CoreHRRecord[]);
        } else if (fileType === 'payroll') {
          onUploadCustomData(undefined, records as unknown as PayrollRecord[]);
        } else if (fileType === 'learning') {
          onUploadCustomData(undefined, undefined, records as unknown as LearningRecord[]);
        } else if (fileType === 'access_directory') {
          onUploadCustomData(undefined, undefined, undefined, records as unknown as AccessDirectoryRecord[]);
        }

        setUploadedFiles(prev => [
          ...prev.filter(f => f.type !== fileType),
          { name: file.name, type: fileType, recordCount: records.length }
        ]);

        setStatusMessage(`Successfully parsed and loaded ${records.length} records from ${file.name}. Reconciliation engine re-evaluated!`);
      } catch (err) {
        setStatusMessage(`Failed to parse ${file.name}. Please ensure valid RFC-4180 comma-separated formatting.`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-purple-100 text-purple-800 font-mono">
              Data Ingestion & Judge Exporter
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-500 font-medium">100% Client-Side In-Memory Execution</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Official Data Pack Ingestion & Judge Test-Set CSV Exporter
          </h1>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Ingest official Emirates CSV packs (<code>core_hr.csv</code>, <code>payroll.csv</code>, <code>learning.csv</code>, <code>access_directory.csv</code>) or export the standardized automated-scoring CSV for immediate evaluation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onExportJudgeCSV}
            className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>1-Click Export Judge Test-Set (CSV)</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{statusMessage}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="underline text-emerald-700 hover:text-emerald-900">
            Dismiss
          </button>
        </div>
      )}

      {/* 6 Official File Dropzones */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">Official Challenge File Ingestion Dropzones</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select files to replace default synthetic datasets in local memory. Zero data leaves your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* File 1: core_hr.csv */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-red-700">core_hr.csv</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-600">
              Primary employee records, employment status, hire dates, job codes, and reporting lines.
            </p>
            <label className="block w-full text-center py-2 px-3 bg-white border border-slate-300 hover:border-red-700 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer shadow-sm transition-colors">
              Choose core_hr.csv
              <input type="file" accept=".csv" onChange={(e) => handleFileUpload(e, 'core_hr')} className="hidden" />
            </label>
          </div>

          {/* File 2: payroll.csv */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-blue-700">payroll.csv</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-600">
              Monthly compensation ledger, bank IBANs, payroll grades, and active disbursement flags.
            </p>
            <label className="block w-full text-center py-2 px-3 bg-white border border-slate-300 hover:border-blue-700 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer shadow-sm transition-colors">
              Choose payroll.csv
              <input type="file" accept=".csv" onChange={(e) => handleFileUpload(e, 'payroll')} className="hidden" />
            </label>
          </div>

          {/* File 3: learning.csv */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-emerald-700">learning.csv</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-600">
              Aviation crew mandatory safety certification statuses, expiry dates, and email anchors.
            </p>
            <label className="block w-full text-center py-2 px-3 bg-white border border-slate-300 hover:border-emerald-700 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer shadow-sm transition-colors">
              Choose learning.csv
              <input type="file" accept=".csv" onChange={(e) => handleFileUpload(e, 'learning')} className="hidden" />
            </label>
          </div>

          {/* File 4: access_directory.csv */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-amber-700">access_directory.csv</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-600">
              Active Directory logins, airport security badge access zones (DXB-T3-Airside, DWC), and GUIDs.
            </p>
            <label className="block w-full text-center py-2 px-3 bg-white border border-slate-300 hover:border-amber-700 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer shadow-sm transition-colors">
              Choose access_directory.csv
              <input type="file" accept=".csv" onChange={(e) => handleFileUpload(e, 'access_directory')} className="hidden" />
            </label>
          </div>

          {/* File 5: data_dictionary.md */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-purple-700">data_dictionary.md</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-600">
              Taxonomy standards: Grade bands EK-G1 through EK-G12, min/max salary limits, and location codes.
            </p>
            <div className="py-2 px-3 bg-slate-200/60 rounded-lg text-xs font-mono text-slate-600 text-center">
              Loaded (Emirates Standard)
            </div>
          </div>

          {/* File 6: dependencies.md */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-cyan-700">dependencies.md</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-[11px] text-slate-600">
              Directed Acyclic Graph linking upstream fields to regulatory and executive reports.
            </p>
            <div className="py-2 px-3 bg-slate-200/60 rounded-lg text-xs font-mono text-slate-600 text-center">
              Active (7 Downstream Feeds)
            </div>
          </div>

        </div>

        {/* Uploaded Files Manifest */}
        {uploadedFiles.length > 0 && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Active Ingested Datasets
            </div>
            <div className="space-y-1">
              {uploadedFiles.map((f, i) => (
                <div key={i} className="flex items-center justify-between text-xs font-mono text-slate-600">
                  <span>{f.name} ({f.type})</span>
                  <span className="text-emerald-700 font-bold">{f.recordCount} rows parsed</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Judge Test-Set CSV Export Specification */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold">Standard Automated-Scoring CSV Schema</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Exact 14-column format ingested by automatic judging evaluation scripts
            </p>
          </div>
          <button
            onClick={onExportJudgeCSV}
            className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-semibold shadow transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Download CSV</span>
          </button>
        </div>

        <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto">
          <code>
            issue_id, unified_entity_id, matched_source_ids, issue_category, affected_systems, field_name, conflicting_values, suggested_fix_value, confidence_score, priority_rank, business_impact_score, plain_language_explanation, downstream_systems_and_reports_affected, human_approval_status
          </code>
        </div>
      </div>

    </div>
  );
};
