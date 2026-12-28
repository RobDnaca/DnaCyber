/* DNA Cyber health check: question bank. Option 0 is always the best answer (scored 1).
   Each fix links to a portal guide by id. */
window.DNA_QUESTIONS = {
 "version": "2026.12",
 "areas": [
  {
   "id": "identity",
   "name": "Logins and access",
   "desc": "MFA, passwords, admin rights and leavers"
  },
  {
   "id": "payments",
   "name": "Email and payments",
   "desc": "Phishing, fake invoices and payment checks"
  },
  {
   "id": "devices",
   "name": "Devices and software",
   "desc": "Updates, malware protection and lost devices"
  },
  {
   "id": "backups",
   "name": "Data and backups",
   "desc": "Recovering from ransomware or a failed drive"
  },
  {
   "id": "network",
   "name": "Network and remote access",
   "desc": "Router, Wi-Fi and working from outside the office"
  },
  {
   "id": "readiness",
   "name": "Readiness and policy",
   "desc": "Incident plan, insurance, software control and sensitive data"
  }
 ],
 "essential_eight": [
  {
   "id": "patch_apps",
   "name": "Patch applications"
  },
  {
   "id": "patch_os",
   "name": "Patch operating systems"
  },
  {
   "id": "mfa",
   "name": "Multi-factor authentication"
  },
  {
   "id": "admin",
   "name": "Restrict administrative privileges"
  },
  {
   "id": "app_control",
   "name": "Application control"
  },
  {
   "id": "macros",
   "name": "Restrict Microsoft Office macros"
  },
  {
   "id": "hardening",
   "name": "User application hardening"
  },
  {
   "id": "backups",
   "name": "Regular backups"
  }
 ],
 "questions": [
  {
   "id": "mfa_email",
   "area": "identity",
   "weight": 3,
   "critical": true,
   "e8": [
    "mfa"
   ],
   "text": "Is multi-factor authentication (MFA) switched on for every email account?",
   "help": "MFA means a second step after the password, such as an authenticator app, passkey or text code.",
   "options": [
    [
     "Yes, for everyone, using an app or passkey",
     1
    ],
    [
     "Yes, but some people use text-message codes",
     0.7
    ],
    [
     "Only for some staff",
     0.3
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Turn on MFA for every mailbox",
    "detail": "Stolen email passwords are the most common way into a small business. Require an authenticator app or passkey for everyone.",
    "guide": "m365-authenticator",
    "effort": "Quick win"
   }
  },
  {
   "id": "mfa_finance",
   "area": "identity",
   "weight": 3,
   "critical": false,
   "e8": [
    "mfa"
   ],
   "text": "Is MFA on for online banking and accounting software such as Xero or MYOB?",
   "help": "Include every person who can log in, including bookkeepers and advisers.",
   "options": [
    [
     "Yes, for everyone",
     1
    ],
    [
     "For some people",
     0.4
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Lock banking and accounting logins with MFA",
    "detail": "These systems hold bank details and approve payments. Use an authenticator app for every login.",
    "guide": "accounting-software",
    "effort": "Quick win"
   }
  },
  {
   "id": "password_manager",
   "area": "identity",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Do staff use a password manager instead of reusing passwords?",
   "help": "For example Bitwarden, 1Password, Apple Passwords or Google Password Manager.",
   "options": [
    [
     "Yes, everyone",
     1
    ],
    [
     "Some people",
     0.5
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Roll out a password manager",
    "detail": "Reused passwords turn one website breach into many. A business password manager also lets you remove access when people leave.",
    "guide": "password-manager",
    "effort": "Quick win"
   }
  },
  {
   "id": "admin_rights",
   "area": "identity",
   "weight": 2,
   "critical": false,
   "e8": [
    "admin"
   ],
   "text": "Do staff use everyday accounts without administrator rights on their computers?",
   "help": "Administrator accounts can install software and change security settings.",
   "options": [
    [
     "Yes, admin rights are limited to IT",
     1
    ],
    [
     "Some staff are administrators",
     0.4
    ],
    [
     "Everyone is an administrator",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Remove everyday administrator rights",
    "detail": "Malware runs with the rights of the person who opened it. Keep admin accounts separate and few.",
    "guide": "essential-eight",
    "effort": "Project"
   }
  },
  {
   "id": "offboarding",
   "area": "identity",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "When someone leaves, are their accounts disabled and shared passwords changed on their last day?",
   "help": "Think email, banking, accounting software, social media, Wi-Fi and alarm codes.",
   "options": [
    [
     "Always, on the last day",
     1
    ],
    [
     "Usually, within a week or so",
     0.5
    ],
    [
     "No set process",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Adopt a same-day offboarding checklist",
    "detail": "Old accounts and shared passwords are a quiet way back in for former staff and attackers.",
    "guide": "staff-offboarding",
    "effort": "Quick win"
   }
  },
  {
   "id": "bank_change",
   "area": "payments",
   "weight": 3,
   "critical": true,
   "e8": [],
   "text": "Before paying new or changed bank details, does someone call the supplier on a number you already had?",
   "help": "Not a number from the email or invoice that asks for the change.",
   "options": [
    [
     "Always",
     1
    ],
    [
     "Sometimes",
     0.4
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Make call-back checks mandatory for bank-detail changes",
    "detail": "Payment-redirection fraud is one of the costliest scams for Australian businesses. A phone call on a known number stops it.",
    "guide": "invoice-fraud",
    "effort": "Quick win"
   }
  },
  {
   "id": "two_person",
   "area": "payments",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Do new payees or bank-detail changes need approval from a second person?",
   "help": "One person enters the change, another confirms it before money moves.",
   "options": [
    [
     "Yes, always",
     1
    ],
    [
     "Only for large amounts",
     0.5
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Require two-person approval for payee changes",
    "detail": "A second check catches fake invoices and deepfake “urgent payment” calls.",
    "guide": "deepfake-voice",
    "effort": "Quick win"
   }
  },
  {
   "id": "email_filter",
   "area": "payments",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Do you use advanced email filtering for phishing and malicious attachments, beyond the basic spam filter?",
   "help": "For example a managed email security service or Microsoft Defender for Office 365.",
   "options": [
    [
     "Yes, managed by a provider",
     1
    ],
    [
     "Only the built-in spam filter",
     0.5
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Add managed email security",
    "detail": "Most attacks start with an email. Advanced filtering stops phishing links and attachments before staff see them.",
    "guide": null,
    "service": "Email security",
    "effort": "Project"
   }
  },
  {
   "id": "forwarding_check",
   "area": "payments",
   "weight": 1,
   "critical": false,
   "e8": [],
   "text": "Has anyone checked your mailboxes for forwarding rules you didn’t create in the last six months?",
   "help": "Attackers add hidden rules to keep reading your email.",
   "options": [
    [
     "Yes",
     1
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Check every mailbox for hidden rules",
    "detail": "Hidden forwarding rules are a sign someone is already inside a mailbox.",
    "guide": "email-forwarding",
    "effort": "Quick win"
   }
  },
  {
   "id": "training",
   "area": "payments",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Do staff get cyber awareness training at least once a year?",
   "help": "Short sessions or online modules on phishing, scams and safe habits.",
   "options": [
    [
     "Yes, with phishing tests",
     1
    ],
    [
     "Yes",
     0.7
    ],
    [
     "No",
     0
    ]
   ],
   "fix": {
    "title": "Train staff every year",
    "detail": "Staff who know the scams are your best filter. Short yearly training with practice phishing emails works best.",
    "guide": null,
    "service": "Staff awareness training",
    "effort": "Quick win"
   }
  },
  {
   "id": "os_updates",
   "area": "devices",
   "weight": 3,
   "critical": false,
   "e8": [
    "patch_os"
   ],
   "text": "Are operating system updates installed automatically on all computers and phones?",
   "help": "Windows, macOS, iOS and Android.",
   "options": [
    [
     "Yes, on all devices",
     1
    ],
    [
     "On most devices",
     0.6
    ],
    [
     "Manually, when someone remembers",
     0.2
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Turn on automatic updates everywhere",
    "detail": "Most attacks use flaws that already have a fix. Automatic updates close them within days.",
    "guide": "auto-updates",
    "effort": "Quick win"
   }
  },
  {
   "id": "app_updates",
   "area": "devices",
   "weight": 2,
   "critical": false,
   "e8": [
    "patch_apps",
    "hardening"
   ],
   "text": "Are browsers, Office and other apps kept up to date, with unsupported software removed?",
   "help": "Include PDF readers, browser extensions and older programs nobody uses.",
   "options": [
    [
     "Yes",
     1
    ],
    [
     "Mostly",
     0.6
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Update apps and remove unsupported software",
    "detail": "Old apps and browser extensions are easy targets. Remove what you don’t use and keep the rest updated.",
    "guide": "extension-audit",
    "effort": "Quick win"
   }
  },
  {
   "id": "endpoint",
   "area": "devices",
   "weight": 3,
   "critical": false,
   "e8": [],
   "text": "What protects your computers against malware and ransomware?",
   "help": "EDR (endpoint detection and response) watches for attacks and can isolate a device.",
   "options": [
    [
     "Managed EDR, monitored by a provider",
     1
    ],
    [
     "Business antivirus",
     0.6
    ],
    [
     "Built-in Windows Defender, not managed",
     0.4
    ],
    [
     "Nothing or not sure",
     0
    ]
   ],
   "fix": {
    "title": "Move to managed endpoint security",
    "detail": "Monitored EDR spots ransomware early and can cut off an infected laptop. Many insurers now ask for it.",
    "guide": "ransomware-shield",
    "service": "Endpoint security",
    "effort": "Project"
   }
  },
  {
   "id": "encryption",
   "area": "devices",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Are laptops encrypted with BitLocker or FileVault?",
   "help": "Encryption keeps files unreadable if a laptop is lost or stolen.",
   "options": [
    [
     "Yes, all laptops",
     1
    ],
    [
     "Some",
     0.5
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Encrypt every laptop",
    "detail": "A stolen laptop without encryption is a data breach. BitLocker and FileVault are built in.",
    "guide": "disk-encryption",
    "effort": "Quick win"
   }
  },
  {
   "id": "lost_device",
   "area": "devices",
   "weight": 1,
   "critical": false,
   "e8": [],
   "text": "Can you lock and wipe a lost phone or laptop remotely?",
   "help": "Using Find My, Find Hub, Microsoft Intune or similar.",
   "options": [
    [
     "Yes, phones and laptops",
     1
    ],
    [
     "Phones only",
     0.5
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Set up remote lock and wipe",
    "detail": "Make sure every work device can be found, locked and erased if it goes missing.",
    "guide": "lost-phone",
    "effort": "Quick win"
   }
  },
  {
   "id": "unsupported_os",
   "area": "devices",
   "weight": 2,
   "critical": false,
   "e8": [
    "patch_os"
   ],
   "text": "Are any computers running systems that no longer get security updates, such as Windows 10 after its support ended?",
   "help": "Microsoft ended standard Windows 10 support on 14 October 2025.",
   "options": [
    [
     "None",
     1
    ],
    [
     "One or two",
     0.4
    ],
    [
     "Several",
     0
    ],
    [
     "Not sure",
     0.2
    ]
   ],
   "fix": {
    "title": "Replace or upgrade unsupported computers",
    "detail": "Systems without security updates stay open to known attacks forever. Plan upgrades or extended support.",
    "guide": "auto-updates",
    "effort": "Project"
   }
  },
  {
   "id": "backup_freq",
   "area": "backups",
   "weight": 3,
   "critical": false,
   "e8": [
    "backups"
   ],
   "text": "How often is important business data backed up?",
   "help": "Include accounting files, client documents and email.",
   "options": [
    [
     "Daily or continuously",
     1
    ],
    [
     "Weekly",
     0.6
    ],
    [
     "Monthly or less",
     0.2
    ],
    [
     "No backups",
     0
    ]
   ],
   "fix": {
    "title": "Back up important data every day",
    "detail": "Daily backups mean a ransomware attack or failed drive costs you hours, not weeks.",
    "guide": "ransomware-shield",
    "effort": "Project"
   }
  },
  {
   "id": "backup_offline",
   "area": "backups",
   "weight": 3,
   "critical": true,
   "e8": [
    "backups"
   ],
   "text": "Is at least one backup copy offline or immutable, so ransomware can’t reach it?",
   "help": "Immutable means it can’t be changed or deleted for a set time, even by an administrator.",
   "options": [
    [
     "Yes",
     1
    ],
    [
     "No, backups are always connected",
     0.2
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Keep one backup copy out of ransomware’s reach",
    "detail": "Ransomware deletes or encrypts connected backups first. One offline or immutable copy is what gets you running again.",
    "guide": "essential-eight",
    "effort": "Project"
   }
  },
  {
   "id": "backup_test",
   "area": "backups",
   "weight": 2,
   "critical": false,
   "e8": [
    "backups"
   ],
   "text": "When did you last test restoring files from a backup?",
   "help": "A backup you have never restored is a guess.",
   "options": [
    [
     "Within the last six months",
     1
    ],
    [
     "Within the last year",
     0.6
    ],
    [
     "Never or not sure",
     0
    ]
   ],
   "fix": {
    "title": "Test a restore every quarter",
    "detail": "Restore a few files and one whole folder regularly, so you know backups work before you need them.",
    "guide": "essential-eight",
    "effort": "Quick win"
   }
  },
  {
   "id": "router",
   "area": "network",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Has the router’s admin password been changed from the factory default, with WPS and remote management off?",
   "help": "Check the office router and any home routers used for work.",
   "options": [
    [
     "Yes",
     1
    ],
    [
     "Some of it",
     0.5
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Fix your router’s risky defaults",
    "detail": "Factory passwords, WPS and remote management give attackers easy doors into your network.",
    "guide": "router-defaults",
    "effort": "Quick win"
   }
  },
  {
   "id": "guest_wifi",
   "area": "network",
   "weight": 1,
   "critical": false,
   "e8": [],
   "text": "Are visitors and smart devices (TVs, cameras, speakers) on a separate guest network?",
   "help": "",
   "options": [
    [
     "Yes",
     1
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Move visitors and gadgets to guest Wi-Fi",
    "detail": "Smart devices rarely get updates. A guest network keeps them away from work computers.",
    "guide": "guest-wifi",
    "effort": "Quick win"
   }
  },
  {
   "id": "remote_access",
   "area": "network",
   "weight": 3,
   "critical": true,
   "e8": [
    "mfa"
   ],
   "text": "How do staff reach office systems from outside the office?",
   "help": "Remote desktop open to the internet is one of the most common ransomware entry points.",
   "options": [
    [
     "Cloud apps or VPN, both with MFA",
     1
    ],
    [
     "No remote access needed",
     1
    ],
    [
     "VPN or remote desktop without MFA",
     0
    ],
    [
     "Remote desktop open to the internet",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Put MFA on all remote access",
    "detail": "Close remote desktop to the internet and require MFA on VPN and cloud access.",
    "guide": "essential-eight",
    "effort": "Project"
   }
  },
  {
   "id": "macros",
   "area": "readiness",
   "weight": 1,
   "critical": false,
   "e8": [
    "macros"
   ],
   "text": "Are Microsoft Office macros from the internet blocked?",
   "help": "Macros in emailed Word or Excel files are a classic way to deliver malware.",
   "options": [
    [
     "Yes",
     1
    ],
    [
     "No",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Block Office macros from the internet",
    "detail": "Allow only macros your business needs and trusts.",
    "guide": "essential-eight",
    "effort": "Quick win"
   }
  },
  {
   "id": "app_control",
   "area": "readiness",
   "weight": 2,
   "critical": false,
   "e8": [
    "app_control",
    "hardening"
   ],
   "text": "Can staff install any program they like on work computers?",
   "help": "",
   "options": [
    [
     "No, only approved software can run",
     1
    ],
    [
     "Installs need admin approval",
     0.6
    ],
    [
     "Yes",
     0
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Control what software can run",
    "detail": "Allowing only approved programs blocks most malware that arrives by email or download.",
    "guide": "essential-eight",
    "effort": "Project"
   }
  },
  {
   "id": "incident_plan",
   "area": "readiness",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Do you have a written plan for a cyber incident, with key phone numbers kept somewhere other than your computers?",
   "help": "Who to call, in what order, and who makes decisions.",
   "options": [
    [
     "Yes, and we have practised it",
     1
    ],
    [
     "Yes",
     0.7
    ],
    [
     "No",
     0
    ]
   ],
   "fix": {
    "title": "Write a one-page incident plan",
    "detail": "In the first hour, a plan keeps money recoverable and evidence intact.",
    "guide": "breach-first-hour",
    "effort": "Quick win"
   }
  },
  {
   "id": "insurance",
   "area": "readiness",
   "weight": 1,
   "critical": false,
   "e8": [],
   "text": "Do you have cyber insurance?",
   "help": "",
   "options": [
    [
     "Yes, reviewed in the last year",
     1
    ],
    [
     "Yes",
     0.7
    ],
    [
     "No",
     0.2
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Review cyber insurance and its conditions",
    "detail": "Check what the policy covers and which security controls it assumes you have.",
    "guide": "insurer-questions",
    "effort": "Quick win"
   }
  },
  {
   "id": "sensitive_data",
   "area": "readiness",
   "weight": 2,
   "critical": false,
   "e8": [],
   "text": "Do you hold customer ID documents, tax file numbers or health information, and where?",
   "help": "Includes copies of passports and licences collected for AML/CTF checks.",
   "options": [
    [
     "Yes, in a secure system with limited access",
     1
    ],
    [
     "Yes, in email or shared folders",
     0.2
    ],
    [
     "We don’t hold this kind of data",
     1
    ],
    [
     "Not sure",
     0
    ]
   ],
   "fix": {
    "title": "Move sensitive records into a secure system",
    "detail": "ID documents and TFNs sitting in inboxes are what criminals look for. Store them in one place, restrict access, and delete old copies.",
    "guide": "aml-tranche2",
    "effort": "Project"
   }
  }
 ]
};
