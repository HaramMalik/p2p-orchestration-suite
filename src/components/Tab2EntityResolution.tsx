import React, { useState } from 'react';
import { GoldenEntity, CoreHRRecord, PayrollRecord, AccessDirectoryRecord, LearningRecord } from '../engine/types';
import { jaroWinklerSimilarity, levenshteinDistance, normalizeEmployeeName } from '../engine/algorithms';
import { 
  GitMerge, 
  Search, 
  PlusCircle, 
  Save, 
  Sparkles, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

interface Tab2EntityResolutionProps {
  goldenEntities: GoldenEntity[];
  coreHR: CoreHRRecord[];
  payroll: PayrollRecord[];
  onUpdateCoreHRRecord: (updated: CoreHRRecord) => void;
  onInjectBrokenRecord: () => void;
  onResetDatasets: () => void;
}

export const Tab2EntityResolution: React.FC<Tab2EntityResolutionProps> = ({
  goldenEntities,
  coreHR,
  payroll,
  onUpdateCoreHRRecord,
  onInjectBrokenRecord,
  onResetDatasets
}) => {
  const [selectedEntityId, setSelectedEntityId] = useState<string>(goldenEntities[0]?.unified_entity_id || 'ENT-0001');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interactive String Similarity Sandbox
  const [testStringA, setTestStringA] = useState<string>('Mohammed Al-Hashemi');
  const [testStringB, setTestStringB] = useState<string>('Muhammad Al Hashemi');

  // Inline table edit state
  const [editingEmpId, setEditingEmpId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<CoreHRRecord>>({});
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  const selectedEntity = goldenEntities.find(g => g.unified_entity_id === selectedEntityId) || goldenEntities[0];

  // Algorithmic similarity calculation on test strings
  const simScore = jaroWinklerSimilarity(testStringA, testStringB);
  const levDist = levenshteinDistance(testStringA, testStringB);
  const normA = normalizeEmployeeName(testStringA);
  const normB = normalizeEmployeeName(testStringB);
  const normSimScore = jaroWinklerSimilarity(normA, normB);

  const filteredEntities = goldenEntities.filter(g =>
    g.unified_entity_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.primary_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartEdit = (rec: CoreHRRecord) => {
    setEditingEmpId(rec.emp_id);
    setEditFormData({ ...rec });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmpId || !editFormData.emp_id) return;

    onUpdateCoreHRRecord(editFormData as CoreHRRecord);
    setEditingEmpId(null);
    setSaveBanner(`Successfully updated record ${editingEmpId}. Re-executing fuzzy resolution and anomaly detection live!`);
    setTimeout(() => setSaveBanner(null), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 font-mono">
              Engine Component: Entity Resolution
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-500 font-medium">Jaro-Winkler + Levenshtein + Arabic Transliteration Normalizer</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Cross-System Entity Resolution Studio & Live Record Editor
          </h1>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Watch the algorithmic entity resolver bind records across 4 systems despite divergent IDs (<code>EK-XXXX</code>, <code>PAY-XXXX</code>, <code>LRN-XXXX</code>, <code>AD-XXXX</code>) and name variations.
            Edit any raw cell or inject broken rows to trigger real-time re-matching!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onInjectBrokenRecord}
            className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Inject Broken Anomaly Record</span>
          </button>
          <button
            onClick={onResetDatasets}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Data</span>
          </button>
        </div>
      </div>

      {saveBanner && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center gap-2 shadow-sm animate-pulse">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{saveBanner}</span>
        </div>
      )}

      {/* Interactive String Similarity Algorithm Sandbox */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold">Interactive Fuzzy String Similarity Algorithm Sandbox</h2>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Zero Simulated Mocking — Real Execution</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">String A (e.g. Core HR Name)</label>
            <input
              type="text"
              value={testStringA}
              onChange={(e) => setTestStringA(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <div className="text-[11px] text-slate-500 font-mono mt-1">Phonetic Normalized: "{normA}"</div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">String B (e.g. Payroll / Directory Name)</label>
            <input
              type="text"
              value={testStringB}
              onChange={(e) => setTestStringB(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <div className="text-[11px] text-slate-500 font-mono mt-1">Phonetic Normalized: "{normB}"</div>
          </div>
        </div>

        {/* Algorithm Outputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-800 font-mono text-xs">
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            <div className="text-slate-400 text-[11px]">Raw Jaro-Winkler Score</div>
            <div className="text-xl font-bold text-amber-400 mt-0.5">{(simScore * 100).toFixed(1)}%</div>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            <div className="text-slate-400 text-[11px]">Normalized Transliterated Match</div>
            <div className="text-xl font-bold text-emerald-400 mt-0.5">{(normSimScore * 100).toFixed(1)}%</div>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            <div className="text-slate-400 text-[11px]">Levenshtein Edit Distance</div>
            <div className="text-xl font-bold text-blue-400 mt-0.5">{levDist} Edits</div>
          </div>
        </div>
      </div>

      {/* Golden Entity Matcher Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Entity List */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Resolved Golden Entities ({goldenEntities.length})
            </h3>
            <span className="text-xs text-slate-500 font-mono">Top Linked</span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search Golden Entity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            />
          </div>

          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
            {filteredEntities.slice(0, 35).map((entity) => {
              const isSelected = entity.unified_entity_id === selectedEntityId;
              return (
                <div
                  key={entity.unified_entity_id}
                  onClick={() => setSelectedEntityId(entity.unified_entity_id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-red-50/80 border-red-300 shadow-sm'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-red-700">{entity.unified_entity_id}</span>
                      <span className="text-xs font-semibold text-slate-900">{entity.primary_name}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {entity.department} · Grade {entity.grade} · {entity.status}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {entity.confidence_score}%
                    </span>
                    <div className="text-[10px] text-slate-400 mt-0.5">{entity.matchedSources.length} Systems</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Golden Entity Anatomy Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-mono">
                Golden Entity Detail
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">{selectedEntity.primary_name}</h2>
              <div className="text-xs text-slate-500 font-mono mt-0.5">ID: {selectedEntity.unified_entity_id} · DOB: {selectedEntity.dob}</div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-500 font-mono">Overall Composite Match</div>
              <div className="text-2xl font-extrabold text-emerald-600 font-mono">{selectedEntity.confidence_score}%</div>
            </div>
          </div>

          {/* Matched Source Systems Cards */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Matched Source System Linkages
            </h4>

            <div className="grid grid-cols-1 gap-3">
              {selectedEntity.matchedSources.map((source, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                        {source.system.toUpperCase()}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-900">Record: {source.recordId}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-700">
                      Confidence: {source.matchConfidence}%
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <div className="font-medium text-slate-700">Algorithmic Match Signals:</div>
                    <ul className="list-disc list-inside text-[11px] text-slate-500 font-mono">
                      {source.matchSignals.map((sig, sIdx) => (
                        <li key={sIdx}>{sig}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Editable Live Core HR Raw Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Live Raw Dataset Inspector & Inline Cell Editor</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click "Edit" on any employee row to alter status, grade, or department. Changes immediately re-trigger the live reconciliation engine!
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/50">
                <th className="py-2.5 px-3">Emp ID</th>
                <th className="py-2.5 px-3">Full Name</th>
                <th className="py-2.5 px-3">Department</th>
                <th className="py-2.5 px-3">Job Code</th>
                <th className="py-2.5 px-3">Grade</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coreHR.slice(0, 15).map((chr) => {
                const isEditing = editingEmpId === chr.emp_id;

                if (isEditing) {
                  return (
                    <tr key={chr.emp_id} className="bg-amber-50/60">
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">{chr.emp_id}</td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={editFormData.full_name || ''}
                          onChange={(e) => setEditFormData({ ...editFormData, full_name: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={editFormData.department || ''}
                          onChange={(e) => setEditFormData({ ...editFormData, department: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={editFormData.job_code || ''}
                          onChange={(e) => setEditFormData({ ...editFormData, job_code: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs font-mono"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={editFormData.grade || ''}
                          onChange={(e) => setEditFormData({ ...editFormData, grade: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs font-mono"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={editFormData.location || ''}
                          onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs font-mono"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <select
                          value={editFormData.status || 'Active'}
                          onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                          className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs font-mono"
                        >
                          <option value="Active">Active</option>
                          <option value="Terminated">Terminated</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Resigned">Resigned</option>
                        </select>
                      </td>
                      <td className="py-2 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={handleSaveEdit}
                            className="px-2.5 py-1 bg-red-700 hover:bg-red-800 text-white font-semibold rounded text-[11px]"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingEmpId(null)}
                            className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[11px]"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={chr.emp_id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-red-700">{chr.emp_id}</td>
                    <td className="py-2.5 px-3 font-medium text-slate-900">{chr.full_name}</td>
                    <td className="py-2.5 px-3 text-slate-600">{chr.department}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-600">{chr.job_code}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-800">{chr.grade}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-600">{chr.location}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                        chr.status === 'Terminated' ? 'bg-red-100 text-red-800' :
                        chr.status === 'On Leave' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {chr.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => handleStartEdit(chr)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-semibold transition-colors"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
