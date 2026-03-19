import { motion } from 'framer-motion';
import { User, ChevronRight } from 'lucide-react';

const Settings: React.FC = () => {
  const settingsSections = [
    {
      icon: User,
      title: 'Profile Settings',
      description: 'Manage your account information and preferences',
      items: [
        { label: 'Edit Profile', type: 'action' as const, action: () => {} },
        { label: 'Change Password', type: 'action' as const, action: () => {} },
        { label: 'Email Preferences', type: 'action' as const, action: () => {} },
      ],
    },
  ];

  return (
    <div className="h-screen overflow-y-auto bg-[#222831] p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-xl mx-auto sm:mx-0 sm:ml-4 md:ml-6 lg:ml-12"
      >
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#DFD0B8] mb-2">Settings</h1>
          <p className="text-sm sm:text-base text-[#948979]">Manage your account settings and preferences</p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-4 sm:space-y-6">
          {settingsSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="bg-[#393e46]/80 rounded-2xl p-4 sm:p-6 border border-[#948979]/20"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#DFD0B8]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <section.icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#DFD0B8]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#DFD0B8]">{section.title}</h3>
                  <p className="text-xs sm:text-sm text-[#948979]">{section.description}</p>
                </div>
              </div>

              <div className="space-y-1">
                {section.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between p-3 sm:p-4 hover:bg-[#222831]/50 rounded-xl transition-colors cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base text-[#948979] group-hover:text-[#DFD0B8] transition-colors">
                      {item.label}
                    </span>
                    <div className="flex items-center gap-2 text-[#948979] group-hover:text-[#DFD0B8] transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 sm:mt-8 bg-[#393e46]/80 rounded-2xl p-4 sm:p-6 border border-red-500/30"
        >
          <h3 className="text-base sm:text-lg font-semibold text-red-400 mb-2">Danger Zone</h3>
          <p className="text-[#948979] text-xs sm:text-sm mb-4">
            These actions are irreversible. Please proceed with caution.
          </p>
          <button className="px-3 py-2 sm:px-4 sm:py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm sm:text-base">
            Delete Account
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Settings;
