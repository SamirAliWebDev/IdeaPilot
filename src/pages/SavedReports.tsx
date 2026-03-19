import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Trash2, ArrowLeft, X, Eye } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

interface SavedReport {
  id: string;
  idea: string;
  analysis: string;
  status: string;
  timestamp: string;
}

const SavedReports: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<SavedReport | null>(null);

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      try {
        if (user) {
          // Load from Firestore
          const reportsRef = collection(db, 'users', user.uid, 'reports');
          const q = query(reportsRef, orderBy('timestamp', 'desc'));
          const querySnapshot = await getDocs(q);
          const reports: SavedReport[] = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          } as SavedReport));
          setSavedReports(reports);
        } else {
          // Fall back to localStorage for non-logged-in users
          const reports = localStorage.getItem('savedReports');
          if (reports) {
            setSavedReports(JSON.parse(reports));
          }
        }
      } catch (error) {
        console.error('Error loading reports:', error);
        // Fall back to localStorage on error
        const reports = localStorage.getItem('savedReports');
        if (reports) {
          setSavedReports(JSON.parse(reports));
        }
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, [user]);

  const deleteReport = async (id: string) => {
    try {
      if (user) {
        // Delete from Firestore
        await deleteDoc(doc(db, 'users', user.uid, 'reports', id));
      } else {
        // Delete from localStorage
        const updatedReports = savedReports.filter(report => report.id !== id);
        setSavedReports(updatedReports);
        localStorage.setItem('savedReports', JSON.stringify(updatedReports));
      }
      
      // Update UI
      setSavedReports(savedReports.filter(report => report.id !== id));
    } catch (error) {
      console.error('Error deleting report:', error);
    }
  };

  const openReport = (report: SavedReport) => {
    setSelectedReport(report);
  };

  const closeReport = () => {
    setSelectedReport(null);
  };

  return (
    <div className="h-screen overflow-y-auto bg-[#222831] p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 pb-4 border-b border-[#948979]/30"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard/validate')}
              className="flex items-center gap-2 px-4 py-2 bg-[#393e46] text-[#DFD0B8] rounded-xl hover:bg-[#948979]/30 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center">
                <FileText className="h-5 w-5 text-[#DFD0B8]" />
              </div>
              <div>
                <h1 className="text-[#DFD0B8] text-xl sm:text-2xl font-semibold">Saved Reports</h1>
                <p className="text-xs text-[#948979]">{savedReports.length} reports saved</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <p className="text-[#948979] text-lg">Loading reports...</p>
          </div>
        ) : savedReports.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="h-16 w-16 mx-auto text-[#948979] mb-4" />
            <p className="text-[#948979] text-lg">No saved reports yet</p>
            <p className="text-[#948979]/70 text-sm mt-2">
              Validate an idea and click "Save Report" to add it here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {savedReports.map((report, index) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#393e46] rounded-2xl p-6 border border-[#948979]/20 hover:border-[#DFD0B8]/30 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-[#948979] bg-[#222831] px-2 py-1 rounded">
                        {new Date(report.timestamp).toLocaleDateString()}
                      </span>
                      <span className="text-xs text-[#948979] bg-[#222831] px-2 py-1 rounded">
                        {new Date(report.timestamp).toLocaleTimeString()}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          report.status === 'Approved'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {report.status || 'Review Needed'}
                      </span>
                    </div>
                    <h3 className="text-[#DFD0B8] font-medium mb-2 line-clamp-1">
                      {report.idea}
                    </h3>
                    <p className="text-[#948979] text-sm line-clamp-3 whitespace-pre-wrap">
                      {report.analysis.substring(0, 200)}...
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openReport(report)}
                      className="p-2 text-[#948979] hover:text-[#DFD0B8] hover:bg-[#DFD0B8]/10 rounded-lg transition-colors"
                      title="View report"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteReport(report.id)}
                      className="p-2 text-[#948979] hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                      title="Delete report"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Report Viewer Modal */}
      <AnimatePresence>
        {selectedReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeReport}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-3xl max-h-[90vh] bg-[#393e46] rounded-3xl shadow-2xl border border-[#948979]/20 overflow-hidden flex flex-col"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#948979]/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#DFD0B8]/20 rounded-full flex items-center justify-center">
                    <FileText className="h-5 w-5 text-[#DFD0B8]" />
                  </div>
                  <div>
                    <h2 className="text-[#DFD0B8] font-semibold">Saved Report</h2>
                    <p className="text-xs text-[#948979]">
                      {new Date(selectedReport.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeReport}
                  className="p-2 text-[#948979] hover:text-[#DFD0B8] hover:bg-[#DFD0B8]/10 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Status Badge */}
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      selectedReport.status === 'Approved'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {selectedReport.status || 'Review Needed'}
                  </span>
                </div>

                {/* Idea Section */}
                <div>
                  <h3 className="text-sm font-medium text-[#DFD0B8] mb-2 uppercase tracking-wider">
                    Business Idea
                  </h3>
                  <div className="bg-[#222831] rounded-xl p-4">
                    <p className="text-[#DFD0B8] text-base leading-relaxed">
                      {selectedReport.idea}
                    </p>
                  </div>
                </div>

                {/* Analysis Section */}
                <div>
                  <h3 className="text-sm font-medium text-[#DFD0B8] mb-2 uppercase tracking-wider">
                    AI Analysis & Report
                  </h3>
                  <div className="bg-[#222831] rounded-xl p-4">
                    <pre className="text-[#948979] whitespace-pre-wrap font-sans text-sm leading-relaxed">
                      {selectedReport.analysis}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-[#948979]/30 bg-[#222831]/50 flex justify-end gap-3">
                <button
                  onClick={closeReport}
                  className="px-4 py-2 bg-[#393e46] text-[#DFD0B8] rounded-xl hover:bg-[#948979]/30 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SavedReports;
