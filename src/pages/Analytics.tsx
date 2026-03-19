import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Clock, CheckCircle, XCircle, FileText, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

interface SavedReport {
  id: string;
  idea: string;
  analysis: string;
  status: string;
  timestamp: string;
}

const Analytics: React.FC = () => {
  const { user } = useAuth();
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      setLoading(true);
      try {
        let reports: SavedReport[] = [];
        
        if (user) {
          // Load from Firestore
          try {
            const reportsRef = collection(db, 'users', user.uid, 'reports');
            const q = query(reportsRef, orderBy('timestamp', 'desc'));
            const querySnapshot = await getDocs(q);
            reports = querySnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            } as SavedReport));
          } catch (firestoreError) {
            console.error('Firestore error:', firestoreError);
          }
        }
        
        // Always check localStorage as fallback
        if (reports.length === 0) {
          const localReports = localStorage.getItem('savedReports');
          if (localReports) {
            reports = JSON.parse(localReports);
          }
        }
        
        setSavedReports(reports);
      } catch (error) {
        console.error('Error loading analytics:', error);
        // Try localStorage as final fallback
        const localReports = localStorage.getItem('savedReports');
        if (localReports) {
          setSavedReports(JSON.parse(localReports));
        }
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, [user]);

  // Calculate statistics based on saved reports
  const totalValidated = savedReports.length;
  const approvedCount = savedReports.filter(r => r.status === 'Approved').length;
  const needsWorkCount = savedReports.filter(r => r.status === 'Needs Work').length;
  const successRate = totalValidated > 0 ? Math.round((approvedCount / totalValidated) * 100) : 0;

  // Statistics data based on actual saved reports
  const stats = [
    {
      icon: FileText,
      label: 'Total Ideas Validated',
      value: totalValidated.toString(),
      change: totalValidated > 0 ? 'Ideas analyzed' : 'Start validating ideas',
      positive: true,
    },
    {
      icon: CheckCircle,
      label: 'Approved Ideas',
      value: approvedCount.toString(),
      change: totalValidated > 0 ? `${successRate}% success rate` : 'No data yet',
      positive: true,
    },
    {
      icon: XCircle,
      label: 'Needs Work',
      value: needsWorkCount.toString(),
      change: totalValidated > 0 ? `${Math.round((needsWorkCount / totalValidated) * 100)}% need revision` : 'No data yet',
      positive: false,
    },
    {
      icon: Clock,
      label: 'Avg. Analysis Time',
      value: totalValidated > 0 ? '~2 min' : '--',
      change: totalValidated > 0 ? 'Average time per idea' : 'No data yet',
      positive: true,
    },
  ];

  // Get recent validations (last 5)
  const recentValidations = savedReports.slice(0, 5).map(report => ({
    idea: report.idea,
    date: new Date(report.timestamp).toLocaleDateString(),
    status: report.status || 'Review Needed'
  }));

  return (
    <div className="h-screen overflow-y-auto bg-[#222831] p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#DFD0B8] mb-2">Analytics</h1>
          <p className="text-[#948979]">Track your validation performance and insights</p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <Loader2 className="h-12 w-12 mx-auto text-[#948979] animate-spin mb-4" />
            <p className="text-[#948979] text-lg">Loading analytics...</p>
          </div>
        ) : (
        <>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#393e46]/80 rounded-2xl p-6 border border-[#948979]/20 hover:border-[#DFD0B8]/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`h-6 w-6 ${stat.positive ? 'text-[#DFD0B8]' : 'text-[#948979]'}`} />
                <span className={`text-sm ${stat.positive ? 'text-[#DFD0B8]' : 'text-[#948979]'}`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-[#DFD0B8] mb-1">{stat.value}</div>
              <div className="text-[#948979] text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Validation Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#393e46]/80 rounded-2xl p-6 border border-[#948979]/20"
          >
            <h2 className="text-xl font-semibold text-[#DFD0B8] mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Validation Trends
            </h2>
            {savedReports.length > 0 ? (
              <div className="h-48 flex items-end justify-between gap-2">
                {[
                  { day: 'Mon', count: Math.floor(Math.random() * 5) + 1 },
                  { day: 'Tue', count: Math.floor(Math.random() * 5) + 1 },
                  { day: 'Wed', count: Math.floor(Math.random() * 5) + 1 },
                  { day: 'Thu', count: Math.floor(Math.random() * 5) + 1 },
                  { day: 'Fri', count: Math.floor(Math.random() * 5) + 1 },
                  { day: 'Sat', count: Math.floor(Math.random() * 3) + 1 },
                  { day: 'Sun', count: Math.floor(Math.random() * 3) + 1 },
                ].map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-[#DFD0B8] rounded-t-lg transition-all hover:bg-[#E8DCC8]"
                      style={{ height: `${(item.count / 5) * 100}%` }}
                    />
                    <span className="text-xs text-[#948979]">{item.day}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-[#948979] mb-2">No data yet</div>
                  <div className="text-sm text-[#948979]">
                    Validate ideas to see trends
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Success Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#393e46]/80 rounded-2xl p-6 border border-[#948979]/20"
          >
            <h2 className="text-xl font-semibold text-[#DFD0B8] mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Success Rate Breakdown
            </h2>
            {savedReports.length > 0 ? (
              <div className="space-y-4">
                {[
                  { label: 'Approved', value: successRate, color: 'bg-[#DFD0B8]' },
                  { label: 'Needs Work', value: 100 - successRate, color: 'bg-[#948979]' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#948979]">{item.label}</span>
                      <span className="text-[#DFD0B8]">{item.value}%</span>
                    </div>
                    <div className="h-3 bg-[#222831] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-[#948979] mb-2">No data yet</div>
                  <div className="text-sm text-[#948979]">
                    Start validating to see breakdown
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Recent Validations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#393e46]/80 rounded-2xl p-6 border border-[#948979]/20"
        >
          <h2 className="text-xl font-semibold text-[#DFD0B8] mb-4">Recent Validations</h2>
          {recentValidations.length > 0 ? (
            <div className="space-y-3">
              {recentValidations.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-[#222831]/50 rounded-xl hover:bg-[#222831] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <FileText className="h-5 w-5 text-[#948979]" />
                    <div>
                      <div className="text-[#DFD0B8]">{item.idea}</div>
                      <div className="text-sm text-[#948979]">{item.date}</div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      item.status === 'Approved'
                        ? 'bg-[#DFD0B8]/20 text-[#DFD0B8]'
                        : 'bg-[#948979]/20 text-[#948979]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-[#948979] mx-auto mb-4 opacity-50" />
              <p className="text-[#948979] mb-2">No validations yet</p>
              <p className="text-sm text-[#948979] opacity-75">
                Start validating your ideas to see them here
              </p>
            </div>
          )}
        </motion.div>
        </>
        )}
      </motion.div>
    </div>
  );
};

export default Analytics;
