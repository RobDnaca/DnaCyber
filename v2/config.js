/* DNA Cyber portal v2: contact details and service packages.
   Edit this file to change them; nothing else needs to change.
   email: where "Request a call" and "Send my results" emails go. Leave it '' to offer phone only. */
window.DNA_CONFIG = {
  email: '',
  phone: '02 9064 4400',
  tel: '+61290644400',
  address: 'Level 10, 109 Pitt Street, Sydney NSW',
  site: 'https://dnacyber.com.au/',
  v1: '../'
};

/* Service packages. Scope is indicative; pricing is by quotation. */
window.DNA_PACKAGES = [
  {
    id: 'review', name: 'Cyber Essentials Review', kind: 'One-off review',
    suits: 'Owners who want an expert view of where they stand before spending anything.',
    items: ['Walk-through of your health check results with a DNA Cyber specialist',
            'Essential Eight gap review against how you really work',
            'Microsoft 365 or Google Workspace security settings check',
            'A written, prioritised action plan you can do yourself or hand to us'],
    accent: '#4fc3f7'
  },
  {
    id: 'protection', name: 'Small Business Protection', kind: 'One-off setup',
    suits: 'Teams of 2 to 50 who know what to fix but don’t have the time. We implement the top fixes for you.',
    items: ['MFA or passkeys switched on for every account',
            'Email protection: spoofing records (SPF, DKIM, DMARC) and filtering',
            'Endpoint protection installed on every laptop and desktop',
            'Backups set up, with a test restore',
            'A short staff briefing on scams and payment checks'],
    accent: '#22b25a'
  },
  {
    id: 'managed', name: 'Managed Endpoint and Email Security', kind: 'Monthly service',
    suits: 'Businesses without in-house IT that want devices and mailboxes watched every day.',
    items: ['Managed endpoint protection with alerts handled by DNA Cyber',
            'Email filtering for phishing, malware and fake invoices',
            'Update and patch monitoring across your devices',
            'A plain-English monthly security report'],
    accent: '#f0a92e'
  },
  {
    id: 'resilience', name: 'Complete Cyber Resilience', kind: 'Ongoing programme',
    suits: 'Firms with client data or compliance duties: accounting, legal, health and real estate.',
    items: ['Everything in Managed Endpoint and Email Security',
            'Annual Cyber Security Audit',
            'Staff awareness training with phishing simulations',
            'Incident response plan and support on the day',
            'Help with insurer questionnaires and compliance obligations'],
    accent: '#ff8a4c'
  }
];
