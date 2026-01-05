import React from 'react';

const modules = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 9h8M8 13h6" />
      </svg>
    ),
    title: 'ID Verification',
    description: 'Support for all major PH IDs (UMID, Driver’s License, Passport, PhilID).',
    link: '#',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M15 9a3 3 0 0 1-6 0" />
      </svg>
    ),
    title: 'Liveness Check',
    description: 'Prevent spoofing with advanced 3D biometric passive & active liveness.',
    link: '#',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-600"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 3v4M8 3v4" />
      </svg>
    ),
    title: 'Compliance-Ready',
    description: 'Built around BSP and NPC guidelines for local regulatory peace of mind.',
    link: '#',
  },
];

export default function ModuleUI() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">Comprehensive eKYC Suite</h2>
        <p className="text-center text-gray-600 mb-12">
          Everything you need to verify, authenticate, and secure your user base with local
          compliance.
        </p>
        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {modules.map((mod, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow p-8 flex-1 min-w-[250px] max-w-sm mx-auto"
            >
              <div className="mb-4 flex items-center justify-center">{mod.icon}</div>
              <div className="font-semibold text-lg mb-2">{mod.title}</div>
              <div className="text-gray-600 mb-4">{mod.description}</div>
              <a href={mod.link} className="text-blue-600 font-medium hover:underline">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
