/* DNA Cyber safety guides: categories and guide content.
   Add a guide by copying any entry below. Set video:'file.mp4' when its video is ready. */
window.DNA_CATS=[
{id:'devices',name:'Phones, laptops and browsers',desc:'Settings on the devices your team uses every day.',icon:'device',a:'#4fc3f7'},
{id:'accounts',name:'Accounts and email',desc:'Where the money goes out: logins, mailboxes and access.',icon:'mail',a:'#3ddc84'},
{id:'network',name:'Home and office network',desc:'Routers, Wi-Fi and the gadgets connected to them.',icon:'wifi',a:'#7aa7ff'},
{id:'messaging',name:'Messaging and social media',desc:'WhatsApp, Instagram, LinkedIn and Facebook accounts.',icon:'chat',a:'#5eead4'},
{id:'scams',name:'Scams that target your money',desc:'Spot the fraud before the payment leaves your account.',icon:'alert',a:'#ff8a80'},
{id:'briefings',name:'Owner briefings',desc:'What to do, who to call and what the rules say.',icon:'brief',a:'#ffd166'}
];

window.DNA_GUIDES=[
{id:'chrome-listening',cat:'devices',title:'Stop Google listening',hook:'Block websites from your mic and camera, stop Google saving your voice, and switch on Chrome’s strongest protection.',
 why:'Chrome lets any site ask for your microphone and camera, and your Google Account can keep audio from voice searches. Five quick changes close both doors.',
 mins:3,device:'Computer with Chrome',video:'reel01.mp4',
 steps:[
 {t:'Open Chrome settings',d:'Click the three-dot menu at the top right of Chrome, then choose Settings.',path:['Chrome','Menu (three dots)','Settings'],
  ui:{dev:'desk',app:'Google Chrome',url:'chrome://newtab',type:'menu',items:['New tab','New window','New Incognito window','History','Downloads','Extensions','Settings','Help'],pick:'Settings'}},
 {t:'Open Site settings',d:'In the left menu choose Privacy and security, then Site settings. This is where websites ask for your microphone, camera and location.',path:['Settings','Privacy and security','Site settings'],
  ui:{dev:'desk',app:'Settings',url:'chrome://settings/privacy',type:'menu',title:'Privacy and security',items:['Delete browsing data','Privacy Guide','Third-party cookies','Ad privacy','Security','Site settings'],pick:'Site settings'}},
 {t:'Block the microphone',d:'Open Microphone and choose “Don’t allow sites to use your microphone”. You can still allow a video-call site you trust, one at a time.',path:['Site settings','Microphone'],done:'Websites can no longer use your microphone',
  ui:{dev:'desk',app:'Settings',url:'chrome://settings/content/microphone',type:'radio',label:'Default behaviour',opts:['Sites can ask to use your microphone','Don’t allow sites to use your microphone'],from:0,to:1}},
 {t:'Do the same for the camera',d:'Go back to Site settings, open Camera and choose “Don’t allow sites to use your camera”.',path:['Site settings','Camera'],done:'Websites can no longer use your camera',
  ui:{dev:'desk',app:'Settings',url:'chrome://settings/content/camera',type:'radio',label:'Default behaviour',opts:['Sites can ask to use your camera','Don’t allow sites to use your camera'],from:0,to:1}},
 {t:'Stop Google saving your audio',d:'Go to myaccount.google.com, choose Data & privacy, then Web & App Activity. Untick “Include voice and audio activity”.',path:['Google Account','Data & privacy','Web & App Activity'],done:'Google no longer saves your voice and audio activity',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/activitycontrols',type:'switch',rows:[{l:'Include Chrome history and activity',s:'Activity from sites and apps that use Google services',from:true,to:true},{l:'Include voice and audio activity',s:'Audio from your interactions with Search, Assistant and Maps',from:true,to:false}]}},
 {t:'Auto-delete old activity',d:'On the same page open Auto-delete and choose “Older than 3 months”. Google then clears old activity by itself.',path:['Web & App Activity','Auto-delete'],done:'Old activity deletes itself after 3 months',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/activitycontrols',type:'radio',label:'Auto-delete activity',opts:['Older than 3 months','Older than 18 months','Older than 36 months','Don’t auto-delete activity'],from:3,to:0}},
 {t:'Turn on Enhanced protection',d:'Back in Chrome, go to Privacy and security, then Security, and choose Enhanced protection. Chrome then warns you sooner about dangerous sites, downloads and leaked passwords.',path:['Settings','Privacy and security','Security'],done:'Enhanced protection is on',
  ui:{dev:'desk',app:'Settings',url:'chrome://settings/security',type:'radio',label:'Safe Browsing',opts:['Enhanced protection','Standard protection','No protection (not recommended)'],from:1,to:0}}
 ]},

{id:'email-forwarding',cat:'accounts',title:'The backdoor hackers leave behind',hook:'Find and remove the hidden forwarding rules attackers add to Outlook and Gmail so they can keep reading your email.',
 why:'After breaking into a mailbox, attackers often add a forwarding rule or filter so they keep receiving your mail after you change the password. Fake invoices are then sent from inside real conversations.',
 mins:5,device:'Outlook or Gmail on a computer',
 video:'reel10.mp4',steps:[
 {t:'Open Outlook settings',d:'In Outlook on the web or the new Outlook, click the gear icon at the top right, then choose Mail.',path:['Outlook','Settings','Mail'],
  ui:{dev:'desk',app:'Outlook',url:'outlook.office.com/mail',type:'menu',title:'Settings',items:['Accounts','General','Mail','Calendar','People','Copilot'],pick:'Mail'}},
 {t:'Switch off unknown forwarding',d:'Open Forwarding. If forwarding is on to an address you don’t recognise, turn it off and save.',path:['Mail','Forwarding'],done:'Outlook forwarding checked and switched off',
  ui:{dev:'desk',app:'Outlook',url:'outlook.office.com/mail/options/mail/forwarding',type:'switch',rows:[{l:'Enable forwarding',s:'Forward my email to: inbox.backup@out1ook-mail.co (example)',from:true,to:false},{l:'Keep a copy of forwarded messages',s:'Leave a copy in your mailbox',from:true,to:true}]}},
 {t:'Delete rules you didn’t create',d:'Open Rules. Delete any rule you didn’t make, especially ones that forward, delete, or move mail into folders such as RSS Feeds or Archive.',path:['Mail','Rules'],done:'Unknown Outlook rules deleted',
  ui:{dev:'desk',app:'Outlook',url:'outlook.office.com/mail/options/mail/rules',type:'rules',label:'Inbox rules (examples)',items:[{l:'Move newsletters to the Updates folder',ok:true},{l:'Subject has “invoice” or “payment”: move to RSS Feeds, mark as read',ok:false},{l:'Forward mail from the bank to an outside address',ok:false}]}},
 {t:'Disable forwarding in Gmail',d:'In Gmail, click the gear icon, choose See all settings, then the Forwarding and POP/IMAP tab. Choose Disable forwarding and save.',path:['Gmail','See all settings','Forwarding and POP/IMAP'],done:'Gmail forwarding disabled',
  ui:{dev:'desk',app:'Gmail',url:'mail.google.com/mail/#settings/fwdandpop',type:'radio',label:'Forwarding',opts:['Forward a copy of incoming mail to an address','Disable forwarding'],from:0,to:1}},
 {t:'Delete Gmail filters you don’t know',d:'Open the Filters and Blocked Addresses tab. Delete any filter you didn’t set up that forwards mail, deletes it or skips the inbox.',path:['See all settings','Filters and Blocked Addresses'],done:'Unknown Gmail filters deleted',
  ui:{dev:'desk',app:'Gmail',url:'mail.google.com/mail/#settings/filters',type:'rules',label:'Filters (examples)',items:[{l:'From: newsletter@ — apply label “Reading”',ok:true},{l:'Has the words “invoice”: skip inbox, delete it',ok:false}]}},
 {t:'Remove access you didn’t give',d:'In Gmail, open Accounts and Import and check “Grant access to your account”. In Microsoft 365, ask your administrator to check mailbox delegates. Remove anyone you don’t recognise.',path:['Gmail','Accounts and Import','Grant access'],done:'Mailbox access checked',
  ui:{dev:'desk',app:'Gmail',url:'mail.google.com/mail/#settings/accounts',type:'list',items:['Gmail: Grant access to your account','Gmail: Send mail as (addresses you send from)','Microsoft 365: mailbox delegates and permissions']}},
 {t:'Change the password and turn on MFA',d:'From a device you trust, change the email password and turn on an authenticator app or a passkey. Then tell DNA Cyber: a rule you didn’t create usually means someone was inside the mailbox.',path:['Account security','Password and sign-in'],done:'Password changed and MFA on',
  ui:{dev:'desk',app:'Account security',url:'myaccount.microsoft.com',type:'switch',rows:[{l:'Password',s:'Changed today, unique to this account',from:false,to:true},{l:'Two-step verification',s:'Authenticator app or passkey',from:false,to:true}]}}
 ]},

{id:'router-defaults',cat:'network',title:'Your router’s 4 risky defaults',hook:'Change the factory admin password, update the firmware, and switch off WPS and remote management.',
 why:'Many routers leave the factory with a shared admin password, WPS switched on and old firmware. Anyone on your Wi-Fi, and sometimes anyone on the internet, can try those doors.',
 note:'Menu names differ between router brands. Look for the same words in your router’s menus.',
 mins:10,device:'Computer or phone on your Wi-Fi',
 video:'reel05.mp4',steps:[
 {t:'Log in to your router',d:'Type the router’s address into a browser. It is printed on the router’s label, often 192.168.0.1 or 192.168.1.1, along with the admin login.',path:['Browser','192.168.1.1','Log in'],
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1',type:'form',fields:[{l:'Username',v:'admin'},{l:'Password',v:'••••••••'}],button:'Log in'}},
 {t:'Change the admin password',d:'Open Administration or System, then the admin password. Replace the factory password with a long, unique one and keep it in your password manager.',path:['Administration','Admin password'],done:'Router admin password changed',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/admin',type:'field',label:'Admin password',from:'admin (factory default)',to:'Unique, 16 characters, saved in your password manager'}},
 {t:'Update the firmware',d:'Open Firmware update. Install any update offered, and turn on automatic updates if your router has the option.',path:['Administration','Firmware update'],done:'Firmware updated, auto-updates on',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/firmware',type:'switch',rows:[{l:'Automatic firmware updates',s:'Install security fixes when they are released',from:false,to:true}]}},
 {t:'Turn off WPS',d:'WPS lets devices join with a short PIN or a button press. It is convenient and easy to abuse, so switch it off.',path:['Wireless','WPS'],done:'WPS off',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/wireless',type:'switch',rows:[{l:'WPS (Wi-Fi Protected Setup)',s:'Join with a PIN or button press',from:true,to:false}]}},
 {t:'Turn off remote management',d:'Remote management lets the router be changed from the internet. Unless your IT provider needs it, switch it off.',path:['Administration','Remote management'],done:'Remote management off',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/admin',type:'switch',rows:[{l:'Remote management',s:'Allow access to settings from the internet',from:true,to:false}]}},
 {t:'Use strong Wi-Fi security',d:'Under Wireless security choose WPA3, or WPA2/WPA3 mixed if older devices can’t connect, with a long Wi-Fi password.',path:['Wireless','Security'],done:'WPA3 Wi-Fi security',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/wireless',type:'radio',label:'Security mode',opts:['WPA3 Personal','WPA2/WPA3 mixed','WPA2 Personal (AES)','WEP or open (not safe)'],from:2,to:0}},
 {t:'Add a guest network',d:'Turn on the guest network and put visitors, smart TVs, cameras and speakers on it, so they can’t see your work computers.',path:['Wireless','Guest network'],done:'Guest network for visitors and gadgets',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/guest',type:'switch',rows:[{l:'Guest network',s:'Separate Wi-Fi for visitors and smart devices',from:false,to:true},{l:'Allow guests to see local devices',s:'Printers, computers and file shares',from:false,to:false}]}}
 ]},

{id:'whatsapp-takeover',cat:'messaging',title:'WhatsApp account takeover in one text',hook:'Turn on two-step verification, control who adds you to groups and log out devices you don’t know.',
 why:'Most WhatsApp takeovers start with a message asking for the 6-digit code WhatsApp just sent you. With that code, someone can register your number on their phone and message your contacts as you.',
 mins:3,device:'Your phone',
 video:'reel04.mp4',steps:[
 {t:'Turn on two-step verification',d:'Tap Turn on, choose a 6-digit PIN you don’t use anywhere else, and add an email address so you can reset it.',path:['Settings','Account','Two-step verification'],done:'Two-step verification PIN set',
  ui:{dev:'phone',app:'Two-step verification',type:'switch',rows:[{l:'Two-step verification',s:'Ask for your PIN when your number is registered again',from:false,to:true}]}},
 {t:'Add a passkey if offered',d:'If your app shows Passkeys under Account, create one. You then confirm sign-ins with your face, fingerprint or screen lock instead of a text code.',path:['Settings','Account','Passkeys'],done:'Passkey added (where offered)',
  ui:{dev:'phone',app:'Passkeys',type:'switch',rows:[{l:'Passkey',s:'Verify with face, fingerprint or screen lock',from:false,to:true}]}},
 {t:'Control who adds you to groups',d:'Open Privacy, then Groups, and choose My contacts. Strangers can no longer drop you into scam groups.',path:['Settings','Privacy','Groups'],done:'Only contacts can add you to groups',
  ui:{dev:'phone',app:'Groups',type:'radio',label:'Who can add me to groups',opts:['Everyone','My contacts','My contacts except…'],from:0,to:1}},
 {t:'Silence unknown callers',d:'In Privacy, open Calls and turn on Silence unknown callers. Calls from numbers you don’t know go quiet but still show in your call list.',path:['Settings','Privacy','Calls'],done:'Unknown callers silenced',
  ui:{dev:'phone',app:'Calls',type:'switch',rows:[{l:'Silence unknown callers',s:'Calls still appear in the Calls tab',from:false,to:true}]}},
 {t:'Check linked devices',d:'Open Linked devices. Log out of any computer or browser you don’t recognise.',path:['Settings','Linked devices'],done:'Unknown linked devices logged out',
  ui:{dev:'phone',app:'Linked devices',type:'rules',label:'Device status (examples)',items:[{l:'Office PC · Windows · active today',ok:true},{l:'Chrome on Linux · last active 3:12 am',ok:false}],ok:'Yours',bad:'Unknown',gone:'Logged out'}},
 {t:'Never share the 6-digit code',d:'The code WhatsApp texts you is the key to your account. Nobody genuine will ask you for it.',path:['Remember'],done:'You know never to share the code',
  ui:{dev:'phone',app:'Remember',type:'list',items:['WhatsApp staff never ask for your code','A “friend” asking for it is usually a hacked account','Shared it already? Set up WhatsApp again on your phone straight away and turn on two-step verification']}}
 ]},

{id:'invoice-fraud',cat:'scams',title:'The invoice looks real. The bank account isn’t.',hook:'Spot payment-redirection fraud and stop it with one simple rule: call back on a number you already have.',
 why:'Criminals get into a supplier’s mailbox, or yours, wait for a real invoice, then send a copy with new bank details. The email looks right because it sits inside a real conversation.',
 mins:4,device:'Anyone who pays bills',doneTitle:'Your payment rules',
 video:'reel02.mp4',steps:[
 {t:'Treat new bank details as a red flag',d:'Any email that changes where you pay is suspicious until you have checked it, however familiar the sender looks.',path:['Inbox','New message'],done:'Bank-detail changes are always checked',
  ui:{dev:'desk',app:'Mail',type:'email',from:'Accounts · Northline Supplies <accounts@northlinesupplies.com.au>',reply:'accounts@northlinesupplies.com.au',subject:'Updated bank details for invoice INV-20418 (example)',body:'Hi, please note <mark>our bank account has changed</mark>. The new details are below. Kindly <mark>pay today</mark> to avoid <mark>late fees</mark>.',flags:['Changed bank details','Pressure to pay today','Threat of fees']}},
 {t:'Check the real sender',d:'Open the full address and the reply-to address. Look for one changed letter or an extra word, such as northIine (with a capital i) or a different ending.',path:['Message','Sender details'],done:'Sender and reply-to checked',
  ui:{dev:'desk',app:'Mail',type:'email',from:'Accounts · Northline Supplies <accounts@<mark>northIine</mark>supplies.com.au>',reply:'payments@northline-supplies.co',subject:'Re: Invoice INV-20418 (example)',body:'Reply-to goes to <mark>a different domain</mark>, and the sender uses <mark>a capital i in place of an l</mark>.',flags:['Lookalike sender','Different reply-to']}},
 {t:'Call back on a number you already have',d:'Phone the supplier using a number from an earlier invoice, your contract or their website, never the one in the new email.',path:['Phone','Supplier'],done:'Every change confirmed by phone',
  ui:{dev:'phone',app:'Call-back rule',type:'list',items:['Use the number you already hold','Never the number in the email asking for the change','Ask them to confirm the BSB and account number out loud']}},
 {t:'Two people approve new payees',d:'Make it a rule that one person enters a new or changed payee and a second person confirms it before money moves.',path:['Payment process','Approval'],done:'Two-person approval for payee changes',
  ui:{dev:'desk',app:'Payment process',type:'list',items:['One person enters the change','A second person confirms it','The rule applies to staff, the owner and your bookkeeper']}},
 {t:'Never ignore a name mismatch',d:'If your bank shows a name check when you add a payee and says the name doesn’t match, stop and call the supplier.',path:['Banking','Add payee'],done:'Bank name warnings are never ignored',
  ui:{dev:'desk',app:'Online banking',url:'Add a new payee',type:'bank',fields:[{l:'Account name',v:'Northline Supplies Pty Ltd'},{l:'BSB',v:'062-000 (example)'},{l:'Account number',v:'1234 5678 (example)'}],warn:'This account name doesn’t match the account details. Check with the payee before you pay.'}},
 {t:'Already paid? Act within minutes',d:'Speed matters: the sooner the bank knows, the better the chance of getting money back.',path:['Bank','ReportCyber','DNA Cyber'],done:'You know the first three calls to make',
  ui:{dev:'phone',app:'If you have paid',type:'list',items:['Call your bank’s fraud line now and ask for a recall','Report it at cyber.gov.au (ReportCyber)','Tell DNA Cyber so we can check the mailbox for rules and access']}}
 ]},

{id:'breach-first-hour',cat:'briefings',title:'The first hour after a breach',hook:'What to do, in order, when you think your business has been hacked: isolate, call, report, secure.',
 why:'The first hour decides how much you lose. Acting in the right order keeps money recoverable, evidence intact and your reporting duties on track.',
 mins:5,device:'Owners and managers',doneTitle:'Your first-hour plan',
 video:'reel14.mp4',steps:[
 {t:'Don’t pay, don’t wipe',d:'Hold off replying to the attacker or paying anything, and don’t reinstall devices: you would destroy the evidence.',path:['First minutes'],done:'Nothing paid, nothing wiped',
  ui:{dev:'desk',app:'First minutes',type:'list',items:['Don’t reply to the attacker or pay yet','Don’t wipe or reinstall the device','Write down what you saw and when']}},
 {t:'Isolate affected devices',d:'Cut the device off from the network but leave it switched on.',path:['Device','Network'],done:'Affected devices isolated',
  ui:{dev:'desk',app:'Affected computer',type:'switch',rows:[{l:'Wi-Fi and network cable',s:'Disconnect from the office network',from:true,to:false},{l:'Power',s:'Leave the device switched on',from:true,to:true},{l:'Shared drives and backups',s:'Disconnect from this device',from:true,to:false}]}},
 {t:'Money involved? Call the bank',d:'If a payment went out or banking logins were exposed, call your bank’s fraud line before anything else.',path:['Bank','Fraud line'],done:'Bank told straight away',
  ui:{dev:'phone',app:'Bank',type:'list',items:['Ask the bank to stop or recall payments','Ask them to watch the account','Change your online banking password from a clean device']}},
 {t:'Report it',d:'Report the incident at cyber.gov.au through ReportCyber, or call the Australian Cyber Security Hotline on 1300 CYBER1 (1300 292 371).',path:['cyber.gov.au','ReportCyber'],done:'Reported to ASD’s ACSC',
  ui:{dev:'desk',app:'ReportCyber',url:'cyber.gov.au',type:'list',items:['Report online at cyber.gov.au (ReportCyber)','Or call 1300 CYBER1 (1300 292 371)','Keep the report reference number']}},
 {t:'Secure your accounts from a clean device',d:'Using a device that wasn’t affected, change the passwords for email, banking and accounting software, and turn on MFA.',path:['Clean device','Passwords and MFA'],done:'Passwords changed, MFA on',
  ui:{dev:'desk',app:'Account security',type:'switch',rows:[{l:'Email password changed',s:'Microsoft 365 or Google Workspace',from:false,to:true},{l:'Banking and accounting passwords changed',s:'Bank, Xero, MYOB',from:false,to:true},{l:'MFA on every account',s:'Authenticator app or passkey',from:false,to:true}]}},
 {t:'Call your insurer and DNA Cyber',d:'Many cyber policies need early notice. DNA Cyber can contain the incident and preserve evidence. Call 02 9064 4400.',path:['Insurer','DNA Cyber'],done:'Insurer and DNA Cyber called',
  ui:{dev:'phone',app:'Who to call',type:'list',items:['Your cyber insurer (check your policy’s notice rules)','DNA Cyber: 02 9064 4400','Keep screenshots, emails and any ransom note']}},
 {t:'Check your reporting duties',d:'Some businesses must notify regulators. DNA Cyber can confirm which duties apply to you.',path:['Duties'],done:'Reporting duties checked',
  ui:{dev:'desk',app:'Reporting duties',type:'list',items:['Notifiable Data Breaches scheme: notify the OAIC and affected people if you are covered by the Privacy Act and serious harm is likely','Paid a ransom with turnover of over $3 million: report it to ASD within 72 hours','Not sure? Ask DNA which duties apply']}}
 ]}
];

/* More guides. Each guide: id, cat, title, hook, why, mins, device, optional note, video, doneTitle, steps[].
   Each step: t (title), d (description), path (menu path chips), done (line on the finish slide), ui (simplified screen).
   ui.type: menu | radio | switch | rules | list | email | form | field | bank. ui.dev: desk | phone. */
window.DNA_GUIDES.push(

/* ---------- Phones, laptops and browsers ---------- */
{id:'android-mic',cat:'devices',title:'Who used your mic this week?',hook:'Use Android’s Privacy dashboard to see which apps used your microphone, camera and location, and take access away.',
 why:'Apps collect permissions over time and few people check them again. Android keeps a log of which apps used the microphone, camera and location, and you can switch any of them off in a few taps.',
 note:'Menu names differ slightly between Pixel, Samsung and other Android phones. Search Settings for “Privacy dashboard” if you can’t find it.',
 mins:4,device:'Android phone',
 video:'reel28.mp4',steps:[
 {t:'Open the Privacy dashboard',d:'Open Settings, then Security & privacy, then Privacy, and tap Privacy dashboard. On Samsung it is called “Permissions used in last 24 hours”.',path:['Settings','Security & privacy','Privacy dashboard'],
  ui:{dev:'phone',app:'Privacy dashboard',type:'menu',title:'Used in the last 24 hours',items:['Location · 6 apps','Camera · 2 apps','Microphone · 4 apps','See other permissions'],pick:'Microphone · 4 apps'}},
 {t:'Look for apps you didn’t expect',d:'The timeline shows each app and when it used the mic. A call or video app is normal; a torch, game or wallpaper app is not.',path:['Privacy dashboard','Microphone'],done:'Microphone use checked',
  ui:{dev:'phone',app:'Microphone',type:'rules',label:'Timeline (examples)',items:[{l:'Phone · 9:10 am',ok:true},{l:'WhatsApp · 11:42 am',ok:true},{l:'Torch Light Pro · 2:14 am',ok:false}],ok:'Expected',bad:'Unexpected',gone:'Removed'}},
 {t:'Take the permission away',d:'Tap the app, then Microphone, and choose Don’t allow. For apps that do need it, choose Allow only while using the app.',path:['App info','Permissions','Microphone'],done:'Unneeded microphone access removed',
  ui:{dev:'phone',app:'Microphone permission',type:'radio',label:'Microphone access for this app',opts:['Allow only while using the app','Ask every time','Don’t allow'],from:0,to:2}},
 {t:'Repeat for camera and location',d:'Go back to the dashboard and check Camera and Location the same way. Location used “all the time” deserves a second look.',path:['Privacy dashboard','Camera','Location'],done:'Camera and location access checked',
  ui:{dev:'phone',app:'Privacy dashboard',type:'list',items:['Camera: remove apps that never take photos','Location: switch “all the time” apps to “only while using”','Contacts and files: remove apps that don’t need them']}},
 {t:'Use the one-tap kill switches',d:'Swipe down twice from the top of the screen. Tap Microphone access and Camera access to switch them off for every app. Add the tiles with the pencil icon if they are missing.',path:['Quick Settings','Microphone access','Camera access'],done:'Quick Settings mic and camera switches set up',
  ui:{dev:'phone',app:'Quick Settings',type:'switch',rows:[{l:'Microphone access',s:'Off blocks the mic for all apps',from:true,to:false},{l:'Camera access',s:'Off blocks the camera for all apps',from:true,to:false}]}}
 ]},

{id:'iphone-privacy-report',cat:'devices',title:'Which apps are watching you?',hook:'Turn on the iPhone App Privacy Report, remove access you didn’t mean to give, and stop apps asking to track you.',
 why:'iPhone apps ask for the microphone, camera, contacts and location once, and keep that access. The App Privacy Report shows what each app has used in the last seven days.',
 mins:4,device:'iPhone',
 video:'reel34.mp4',steps:[
 {t:'Turn on App Privacy Report',d:'Open Settings, tap Privacy & Security, scroll to the bottom and tap App Privacy Report, then Turn On App Privacy Report.',path:['Settings','Privacy & Security','App Privacy Report'],done:'App Privacy Report on',
  ui:{dev:'phone',app:'App Privacy Report',type:'switch',rows:[{l:'App Privacy Report',s:'Records data and sensor access for 7 days',from:false,to:true}]}},
 {t:'Check data and sensor access',d:'Come back after a day or two. Look under Data & Sensor Access for apps using the microphone, camera, contacts or photos when they have no reason to.',path:['App Privacy Report','Data & Sensor Access'],done:'Data and sensor access reviewed',
  ui:{dev:'phone',app:'App Privacy Report',type:'rules',label:'Data & Sensor Access (examples)',items:[{l:'Maps · Location',ok:true},{l:'Camera · Camera, Microphone',ok:true},{l:'Flashlight+ · Microphone, Contacts',ok:false}],ok:'Expected',bad:'Unexpected',gone:'Access removed'}},
 {t:'Remove access you didn’t mean to give',d:'In Privacy & Security, open Microphone, Camera, Contacts or Photos and switch off any app that doesn’t need it.',path:['Privacy & Security','Microphone'],done:'Unneeded access removed',
  ui:{dev:'phone',app:'Microphone',type:'switch',rows:[{l:'WhatsApp',s:'Voice notes and calls',from:true,to:true},{l:'Flashlight+',s:'Has no reason to listen',from:true,to:false}]}},
 {t:'Stop apps asking to track you',d:'In Privacy & Security, tap Tracking and switch off Allow Apps to Request to Track. Apps are then told no automatically.',path:['Privacy & Security','Tracking'],done:'App tracking requests blocked',
  ui:{dev:'phone',app:'Tracking',type:'switch',rows:[{l:'Allow Apps to Request to Track',s:'Off means every app is told no',from:true,to:false}]}},
 {t:'Turn off precise location where it isn’t needed',d:'In Location Services, tap each app and switch off Precise Location unless it gives directions or deliveries.',path:['Privacy & Security','Location Services','App'],done:'Precise location limited',
  ui:{dev:'phone',app:'Location Services',type:'switch',rows:[{l:'Precise Location',s:'Weather and news apps only need your rough area',from:true,to:false}]}}
 ]},

{id:'voice-history',cat:'devices',title:'Delete what Siri and Google Assistant heard',hook:'Clear saved voice recordings and stop sharing audio to “improve” voice assistants.',
 why:'Voice assistants can keep a history of what you asked and, with some settings, audio recordings. Deleting it and opting out of sharing takes two minutes.',
 mins:3,device:'iPhone or Android',
 video:'reel40.mp4',steps:[
 {t:'Delete Siri history',d:'On iPhone open Settings, tap Siri (Siri & Search on older versions), then Siri & Dictation History, and tap Delete Siri & Dictation History.',path:['Settings','Siri','Siri & Dictation History'],done:'Siri history deleted',
  ui:{dev:'phone',app:'Siri',type:'menu',items:['Talk & Type to Siri','Language','Voice','Siri Responses','Siri & Dictation History'],pick:'Siri & Dictation History'}},
 {t:'Stop sharing audio with Apple',d:'In Settings, tap Privacy & Security, then Analytics & Improvements, and switch off Improve Siri & Dictation.',path:['Privacy & Security','Analytics & Improvements'],done:'Improve Siri & Dictation off',
  ui:{dev:'phone',app:'Analytics & Improvements',type:'switch',rows:[{l:'Share iPhone Analytics',s:'Diagnostics sent to Apple',from:true,to:false},{l:'Improve Siri & Dictation',s:'Lets Apple review samples of your audio',from:true,to:false}]}},
 {t:'Delete Google Assistant activity',d:'Go to myactivity.google.com, filter by Assistant, then choose Delete and All time.',path:['myactivity.google.com','Filter: Assistant','Delete'],done:'Google Assistant activity deleted',
  ui:{dev:'desk',app:'My Google Activity',url:'myactivity.google.com',type:'menu',title:'Delete activity',items:['Last hour','Last day','All time','Custom range'],pick:'All time'}},
 {t:'Stop Google saving audio',d:'In your Google Account, open Data & privacy, then Web & App Activity, and untick Include voice and audio activity.',path:['Google Account','Data & privacy','Web & App Activity'],done:'Google voice and audio activity off',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/activitycontrols',type:'switch',rows:[{l:'Include voice and audio activity',s:'Audio from Search, Assistant and Maps',from:true,to:false}]}},
 {t:'Set auto-delete',d:'On the same page choose Auto-delete and pick Older than 3 months, so anything left is cleared on its own.',path:['Web & App Activity','Auto-delete'],done:'Activity auto-deletes after 3 months',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/activitycontrols',type:'radio',label:'Auto-delete activity',opts:['Older than 3 months','Older than 18 months','Older than 36 months','Don’t auto-delete activity'],from:3,to:0}}
 ]},

{id:'lockscreen-otp',cat:'devices',title:'Your lock screen is leaking OTPs',hook:'Hide message previews on the lock screen, so a thief can’t read your bank codes without unlocking the phone.',
 why:'One-time codes from your bank, email and myGov often pop up on the lock screen. Anyone holding the phone can read them and use them to reset your passwords.',
 note:'Android menus vary by brand. Search Settings for “lock screen notifications” if the path differs.',
 mins:2,device:'iPhone or Android',
 video:'reel15.mp4',steps:[
 {t:'iPhone: show previews only when unlocked',d:'Open Settings, tap Notifications, then Show Previews, and choose When Unlocked. Face ID still shows previews to you.',path:['Settings','Notifications','Show Previews'],done:'iPhone previews hidden on the lock screen',
  ui:{dev:'phone',app:'Show Previews',type:'radio',label:'Show previews',opts:['Always','When Unlocked','Never'],from:0,to:1}},
 {t:'Android (Pixel): hide sensitive content',d:'Open Settings, tap Notifications, and switch off Sensitive notifications. Notifications still arrive, but their text is hidden until you unlock.',path:['Settings','Notifications','Sensitive notifications'],done:'Pixel sensitive notifications hidden',
  ui:{dev:'phone',app:'Notifications',type:'switch',rows:[{l:'Sensitive notifications',s:'Show sensitive content when locked',from:true,to:false}]}},
 {t:'Android (Samsung): hide content',d:'Open Settings, tap Lock screen and AOD, then Notifications, and choose Hide content.',path:['Settings','Lock screen and AOD','Notifications'],done:'Samsung lock screen content hidden',
  ui:{dev:'phone',app:'Notifications',type:'radio',label:'Notification style',opts:['Show content','Hide content','Icons only'],from:0,to:1}},
 {t:'Test it',d:'Lock the phone and send yourself a text. You should see that a message arrived, but not what it says.',path:['Lock','Test message'],done:'Tested with a message',
  ui:{dev:'phone',app:'Lock screen',type:'list',items:['Lock your phone','Send yourself a text from another device','Check the text is hidden until you unlock']}}
 ]},

{id:'stolen-device',cat:'devices',title:'Phone stolen at the pub: settings that save you',hook:'Turn on iPhone Stolen Device Protection and Android Theft protection before you ever need them.',
 why:'Thieves who watch you type your passcode can change your Apple or Google password and lock you out of your accounts in minutes. These settings add face or fingerprint checks and a delay away from home.',
 mins:4,device:'iPhone or Android',
 video:'reel22.mp4',steps:[
 {t:'iPhone: turn on Stolen Device Protection',d:'Open Settings, tap Face ID & Passcode, enter your passcode, and switch on Stolen Device Protection.',path:['Settings','Face ID & Passcode','Stolen Device Protection'],done:'Stolen Device Protection on',
  ui:{dev:'phone',app:'Face ID & Passcode',type:'switch',rows:[{l:'Stolen Device Protection',s:'Face ID needed for passwords and key changes away from familiar places',from:false,to:true}]}},
 {t:'iPhone: require the delay everywhere',d:'Under Require Security Delay, choose Always. Big changes then wait an hour wherever you are.',path:['Stolen Device Protection','Require Security Delay'],done:'Security delay set to Always',
  ui:{dev:'phone',app:'Stolen Device Protection',type:'radio',label:'Require Security Delay',opts:['Away from Significant Locations','Always'],from:0,to:1}},
 {t:'Use a stronger passcode',d:'In Face ID & Passcode, tap Change Passcode, then Passcode Options, and choose a 6-digit or alphanumeric code you don’t use anywhere else.',path:['Face ID & Passcode','Change Passcode'],done:'Stronger passcode set',
  ui:{dev:'phone',app:'Change Passcode',type:'field',label:'Passcode',from:'4 digits, such as a birth year',to:'6 digits or letters and numbers, used only here'}},
 {t:'Android: turn on Theft protection',d:'Open Settings, tap Google, then All services, then Theft protection. Switch on Theft Detection Lock and Offline Device Lock.',path:['Settings','Google','Theft protection'],done:'Android Theft protection on',
  ui:{dev:'phone',app:'Theft protection',type:'switch',rows:[{l:'Theft Detection Lock',s:'Locks the screen if the phone is snatched',from:false,to:true},{l:'Offline Device Lock',s:'Locks the screen if it goes offline for long',from:false,to:true}]}},
 {t:'Guard your passcode in public',d:'Most of these thefts start with someone watching you unlock the phone.',path:['Habits'],done:'Passcode habits in place',
  ui:{dev:'phone',app:'Habits',type:'list',items:['Use Face ID or fingerprint in public','Shield the screen if you must type the code','Never hand an unlocked phone to a stranger']}}
 ]},

{id:'lost-phone',cat:'devices',title:'Lost phone? Lock and wipe it in 2 minutes',hook:'Make sure Find My and Find Hub are on now, and know exactly what to do the moment a phone goes missing.',
 why:'A lost phone holds your email, banking apps and one-time codes. Locking it quickly and, if needed, erasing it keeps that out of someone else’s hands.',
 mins:3,device:'iPhone or Android, plus another device',
 video:'reel09.mp4',steps:[
 {t:'iPhone: check Find My is on',d:'Open Settings, tap your name, then Find My, then Find My iPhone. Switch on Find My iPhone, Find My network and Send Last Location.',path:['Settings','Your name','Find My'],done:'Find My iPhone on',
  ui:{dev:'phone',app:'Find My iPhone',type:'switch',rows:[{l:'Find My iPhone',s:'Locate, lock or erase this iPhone',from:true,to:true},{l:'Send Last Location',s:'Sends the location when the battery is low',from:false,to:true}]}},
 {t:'Android: check Find Hub is on',d:'Search Settings for Find Hub (formerly Find My Device) and make sure it is switched on.',path:['Settings','Search: Find Hub'],done:'Find Hub on',
  ui:{dev:'phone',app:'Find Hub',type:'switch',rows:[{l:'Use Find Hub',s:'Locate, lock or erase this phone',from:false,to:true}]}},
 {t:'iPhone lost: mark it as lost',d:'On another device, open the Find My app or go to icloud.com/find, choose the phone and tap Mark As Lost. It locks and shows your contact message.',path:['icloud.com/find','Your iPhone','Mark As Lost'],done:'You know how to mark an iPhone lost',
  ui:{dev:'desk',app:'Find My',url:'icloud.com/find',type:'menu',title:'Your iPhone',items:['Play Sound','Directions','Mark As Lost','Erase This Device'],pick:'Mark As Lost'}},
 {t:'Android lost: secure the device',d:'Go to google.com/android/find, sign in, choose the phone and select Secure device to lock it with a message.',path:['google.com/android/find','Your phone','Secure device'],done:'You know how to lock an Android phone',
  ui:{dev:'desk',app:'Find Hub',url:'google.com/android/find',type:'menu',title:'Your phone',items:['Play sound','Secure device','Factory reset device'],pick:'Secure device'}},
 {t:'Not coming back? Act fast',d:'If the phone is stolen or gone for good, do these in order.',path:['Erase','Carrier','Accounts'],done:'You know the steps if it’s gone for good',
  ui:{dev:'phone',app:'If it’s gone',type:'list',items:['Erase the phone from Find My or Find Hub','Call your carrier to block the SIM','Change your email and banking passwords and tell your bank']}}
 ]},

{id:'android-unknown-apps',cat:'devices',title:'The one Android switch that blocks fake apps',hook:'Stop apps installing from outside the Play Store and make sure Play Protect is scanning your phone.',
 why:'Scam texts and fake “parcel tracking” or “bank security” links trick people into installing apps from outside the Play Store. Blocking those installs stops most of them.',
 mins:3,device:'Android phone',
 video:'reel25.mp4',steps:[
 {t:'Check Play Protect is on',d:'Open the Play Store, tap your profile picture, then Play Protect, then the settings gear. Switch on Scan apps with Play Protect.',path:['Play Store','Profile','Play Protect'],done:'Play Protect scanning',
  ui:{dev:'phone',app:'Play Protect',type:'switch',rows:[{l:'Scan apps with Play Protect',s:'Checks apps for harmful behaviour',from:false,to:true},{l:'Improve harmful app detection',s:'Sends unknown apps to Google for checking',from:false,to:true}]}},
 {t:'Block installs from other apps',d:'Open Settings, then Apps, then Special app access, then Install unknown apps. Switch off Allow from this source for every app listed. Samsung phones can also turn on Auto Blocker in Security and privacy.',path:['Settings','Apps','Special app access','Install unknown apps'],done:'Unknown-app installs blocked',
  ui:{dev:'phone',app:'Install unknown apps',type:'switch',rows:[{l:'Chrome',s:'Allow from this source',from:true,to:false},{l:'Files',s:'Allow from this source',from:true,to:false},{l:'Messages',s:'Allow from this source',from:true,to:false}]}},
 {t:'Remove apps you don’t recognise',d:'In Settings, open Apps and go through the list. Uninstall anything you didn’t knowingly install.',path:['Settings','Apps','All apps'],done:'Unknown apps removed',
  ui:{dev:'phone',app:'All apps',type:'rules',label:'Installed apps (examples)',items:[{l:'CommBank',ok:true},{l:'Parcel Tracker AU (installed from a text link)',ok:false},{l:'Gmail',ok:true}],ok:'Keep',bad:'Unknown',gone:'Uninstalled'}},
 {t:'The rule to remember',d:'A real bank, courier or government agency will never ask you to install an app from a link.',path:['Rule'],done:'Never install apps from links',
  ui:{dev:'phone',app:'Remember',type:'list',items:['Only install apps from the Play Store','Never from a link in a text, email or call','If an app asks for Accessibility access, stop and check']}}
 ]},

{id:'location-cleanup',cat:'devices',title:'Location spring-clean',hook:'Switch apps to “only while using”, turn off precise location where it isn’t needed, and share photos without your address.',
 why:'Many apps can see where you are all the time, and photos carry the exact place they were taken. A short clean-up limits what apps and the people you share with can learn.',
 mins:5,device:'iPhone or Android',
 video:'reel45.mp4',steps:[
 {t:'iPhone: find apps using Always',d:'Open Settings, then Privacy & Security, then Location Services. Look for apps marked Always.',path:['Settings','Privacy & Security','Location Services'],done:'Always-on location apps found',
  ui:{dev:'phone',app:'Location Services',type:'rules',label:'Apps (examples)',items:[{l:'Maps · While Using',ok:true},{l:'Shopping app · Always',ok:false},{l:'Weather · Always',ok:false}],ok:'Fine',bad:'Always',gone:'Changed'}},
 {t:'iPhone: switch to While Using',d:'Tap each app and choose While Using the App, or Never if it has no reason to know.',path:['Location Services','App'],done:'iPhone apps set to While Using',
  ui:{dev:'phone',app:'Shopping app',type:'radio',label:'Allow location access',opts:['Never','Ask Next Time Or When I Share','While Using the App','Always'],from:3,to:2}},
 {t:'Android: switch to only while using',d:'Open Settings, then Location, then App location permissions. Tap each app and choose Allow only while using the app.',path:['Settings','Location','App location permissions'],done:'Android apps set to while using',
  ui:{dev:'phone',app:'Location permission',type:'radio',label:'Location access for this app',opts:['Allow all the time','Allow only while using the app','Ask every time','Don’t allow'],from:0,to:1}},
 {t:'Turn off precise location',d:'On the same app screen, switch off Precise Location (iPhone) or Use precise location (Android) unless the app gives directions or deliveries.',path:['App','Precise location'],done:'Precise location off where not needed',
  ui:{dev:'phone',app:'Location permission',type:'switch',rows:[{l:'Use precise location',s:'Off shares only your rough area',from:true,to:false}]}},
 {t:'Share photos without the location',d:'On iPhone, tap Share, then Options at the top, and switch off Location before sending. On Android Google Photos, remove location in the photo’s details before sharing.',path:['Photo','Share','Options'],done:'Photos shared without location',
  ui:{dev:'phone',app:'Share options',type:'switch',rows:[{l:'Location',s:'Include where the photo was taken',from:true,to:false}]}}
 ]},

{id:'sim-pin',cat:'devices',title:'Stop SIM-swap fraud with a SIM PIN',hook:'Lock your SIM with a PIN and add extra checks to your mobile account, so nobody can take over your number.',
 why:'Your mobile number receives bank and email codes. A SIM PIN stops someone using your SIM in another phone, and an account password with your carrier makes it harder to port or swap your number.',
 note:'Wrong PIN three times locks the SIM until you enter the PUK. Get your PUK from your carrier before you start.',
 mins:4,device:'iPhone or Android',
 video:'reel06.mp4',steps:[
 {t:'Get your default PIN and PUK',d:'Find the default SIM PIN and the PUK on your carrier’s website, in its app or on the card your SIM came in.',path:['Carrier app','SIM details'],done:'PIN and PUK found',
  ui:{dev:'phone',app:'Before you start',type:'list',items:['Default SIM PIN from your carrier','PUK code from your carrier’s app or account','A new 4 to 8 digit PIN you will remember']}},
 {t:'iPhone: turn on SIM PIN',d:'Open Settings, tap Mobile Service (or Mobile Data), tap your SIM, then SIM PIN. Switch it on and enter the default PIN.',path:['Settings','Mobile Service','SIM PIN'],done:'iPhone SIM PIN on',
  ui:{dev:'phone',app:'SIM PIN',type:'switch',rows:[{l:'SIM PIN',s:'Ask for a PIN when the phone restarts',from:false,to:true}]}},
 {t:'Change it from the default',d:'Tap Change PIN, enter the default PIN, then your new PIN twice.',path:['SIM PIN','Change PIN'],done:'SIM PIN changed from the default',
  ui:{dev:'phone',app:'Change PIN',type:'field',label:'SIM PIN',from:'Carrier default PIN',to:'Your own 4 to 8 digit PIN'}},
 {t:'Android: turn on SIM card lock',d:'Search Settings for SIM lock. On Pixel it is under Security & privacy, More security settings, SIM card lock. Switch on Lock SIM card and change the PIN.',path:['Settings','Security & privacy','SIM card lock'],done:'Android SIM lock on',
  ui:{dev:'phone',app:'SIM card lock',type:'switch',rows:[{l:'Lock SIM card',s:'Require PIN to use phone',from:false,to:true}]}},
 {t:'Protect your mobile account',d:'Call your carrier or open its app and add an account password or extra ID check for any SIM swap or number port.',path:['Carrier','Account security'],done:'Carrier account protected',
  ui:{dev:'phone',app:'Carrier account',type:'list',items:['Add an account PIN or password','Ask for extra ID checks on SIM swaps and ports','Turn on alerts for account changes']}}
 ]},

{id:'webcam-check',cat:'devices',title:'Is your webcam on right now?',hook:'See which apps can use your camera and microphone on Windows and Mac, and switch off the ones that shouldn’t.',
 why:'Desktop apps and browsers collect camera and microphone access just like phone apps. Both Windows and Mac let you see and remove that access in one place.',
 mins:4,device:'Windows or Mac computer',
 video:'reel31.mp4',steps:[
 {t:'Windows: review camera access',d:'Open Settings, then Privacy & security, then Camera. Switch off apps that don’t need the camera.',path:['Settings','Privacy & security','Camera'],done:'Windows camera access reviewed',
  ui:{dev:'desk',app:'Settings',url:'Privacy & security › Camera',type:'switch',rows:[{l:'Let apps access your camera',s:'Master switch',from:true,to:true},{l:'Microsoft Teams',s:'Video calls',from:true,to:true},{l:'Photo editor',s:'Has no reason to use the camera',from:true,to:false}]}},
 {t:'Windows: review microphone access',d:'Go back and open Microphone. The Recent activity list shows which apps used it recently.',path:['Privacy & security','Microphone'],done:'Windows microphone access reviewed',
  ui:{dev:'desk',app:'Settings',url:'Privacy & security › Microphone',type:'rules',label:'Recent activity (examples)',items:[{l:'Microsoft Teams · today 10:02',ok:true},{l:'Game launcher · today 2:40 am',ok:false}],ok:'Expected',bad:'Unexpected',gone:'Switched off'}},
 {t:'Mac: review camera and microphone',d:'Open System Settings, then Privacy & Security, then Camera and Microphone. Switch off any app that shouldn’t have access.',path:['System Settings','Privacy & Security','Camera'],done:'Mac camera and microphone reviewed',
  ui:{dev:'desk',app:'System Settings',url:'Privacy & Security › Camera',type:'switch',rows:[{l:'Zoom',s:'Video meetings',from:true,to:true},{l:'Screen recorder',s:'Not used any more',from:true,to:false}]}},
 {t:'Know the warning lights',d:'Learn the signs that the camera or microphone is in use right now.',path:['Indicators'],done:'You know the in-use indicators',
  ui:{dev:'desk',app:'Signs it’s in use',type:'list',items:['Laptop camera light on next to the lens','Mac: green dot (camera) or orange dot (microphone) in the menu bar','Windows: camera or microphone icon in the taskbar']}},
 {t:'Cover it when you don’t need it',d:'A sliding webcam cover costs a few dollars. For laptops with thin bezels, use one made for laptops so the lid still closes.',path:['Habit'],done:'Webcam cover in place',
  ui:{dev:'desk',app:'Habits',type:'list',items:['Fit a slim sliding webcam cover','Close video apps after meetings','Mute the mic by default in meeting apps']}}
 ]},

{id:'extension-audit',cat:'devices',title:'Extensions that read everything you type',hook:'Remove browser extensions you don’t use and limit the rest to work only when you click them.',
 why:'Extensions with access to “all sites” can read the pages you visit, including email and banking. Popular extensions are sometimes sold and turned into spyware by new owners.',
 mins:4,device:'Chrome or Edge',
 video:'reel37.mp4',steps:[
 {t:'Open your extensions',d:'Type chrome://extensions in Chrome, or edge://extensions in Edge, and press Enter.',path:['Address bar','chrome://extensions'],
  ui:{dev:'desk',app:'Extensions',url:'chrome://extensions',type:'menu',title:'Your extensions (examples)',items:['Password manager','PDF converter','Coupon finder','Ad blocker'],pick:'Coupon finder'}},
 {t:'Remove what you don’t use',d:'Click Remove on anything you don’t recognise or haven’t used in months. Fewer extensions means fewer ways in.',path:['Extensions','Remove'],done:'Unused extensions removed',
  ui:{dev:'desk',app:'Extensions',url:'chrome://extensions',type:'rules',label:'Extensions (examples)',items:[{l:'Password manager · used daily',ok:true},{l:'Coupon finder · reads all sites',ok:false},{l:'PDF converter · not used since 2024',ok:false}],ok:'Keep',bad:'Unused',gone:'Removed'}},
 {t:'Limit site access to “On click”',d:'For each extension you keep, click Details, then under Site access choose On click. It only runs when you click its icon.',path:['Extension','Details','Site access'],done:'Extensions run only on click',
  ui:{dev:'desk',app:'Extension details',url:'chrome://extensions/?id=…',type:'radio',label:'Site access',opts:['On click','On specific sites','On all sites'],from:2,to:0}},
 {t:'Run Safety Check',d:'In Chrome, open Settings, then Privacy and security, then Safety Check. It flags extensions that were removed from the store or may be harmful.',path:['Settings','Privacy and security','Safety Check'],done:'Safety Check run',
  ui:{dev:'desk',app:'Settings',url:'chrome://settings/safetyCheck',type:'list',items:['Passwords: no leaked passwords found','Extensions: 1 extension to review','Updates: Chrome is up to date']}},
 {t:'Install with care',d:'Before adding a new extension, check who publishes it and what it asks for.',path:['Chrome Web Store'],done:'Extension install rules set',
  ui:{dev:'desk',app:'Before you install',type:'list',items:['Only from the official Chrome or Edge store','Check the publisher and recent reviews','Say no if it wants to read all sites for no clear reason']}}
 ]},

{id:'ransomware-shield',cat:'devices',title:'Turn on the free ransomware shield in Windows',hook:'Switch on Controlled folder access in Windows Security so unknown apps can’t encrypt your documents.',
 why:'Ransomware works by encrypting your files. Windows has a built-in feature that blocks untrusted apps from changing files in your protected folders, but it is switched off by default.',
 note:'If you use a different antivirus product, it may manage these settings instead. Ask DNA Cyber if unsure.',
 mins:4,device:'Windows 10 or 11',
 video:'reel19.mp4',steps:[
 {t:'Open Windows Security',d:'Click Start, type Windows Security and open it. Choose Virus & threat protection.',path:['Start','Windows Security','Virus & threat protection'],
  ui:{dev:'desk',app:'Windows Security',type:'menu',items:['Home','Virus & threat protection','Account protection','Firewall & network protection','App & browser control','Device security'],pick:'Virus & threat protection'}},
 {t:'Switch on Controlled folder access',d:'Scroll to Ransomware protection, click Manage ransomware protection, and switch on Controlled folder access.',path:['Virus & threat protection','Manage ransomware protection'],done:'Controlled folder access on',
  ui:{dev:'desk',app:'Ransomware protection',type:'switch',rows:[{l:'Controlled folder access',s:'Protect files and folders from unauthorised changes',from:false,to:true}]}},
 {t:'Add your work folders',d:'Click Protected folders, then Add a protected folder. Add any folder outside Documents, Pictures and Desktop where you keep work.',path:['Ransomware protection','Protected folders'],done:'Work folders protected',
  ui:{dev:'desk',app:'Protected folders',type:'list',items:['Documents, Pictures, Videos, Music, Desktop (added by Windows)','C:\\Clients (added by you)','D:\\Accounts (added by you)']}},
 {t:'Allow a trusted app if it’s blocked',d:'If a trusted program can’t save files, open Allow an app through Controlled folder access and add it. Never add an app you don’t recognise.',path:['Ransomware protection','Allow an app'],done:'Trusted apps allowed',
  ui:{dev:'desk',app:'Allowed apps',type:'rules',label:'Recently blocked (examples)',items:[{l:'Accounting software · tried to save a file',ok:true},{l:'invoice_viewer.exe · from an email attachment',ok:false}],ok:'Allow',bad:'Unknown',gone:'Stay blocked'}},
 {t:'Back up as well',d:'The shield lowers the risk; a backup is what gets you running again.',path:['Backups'],done:'Backups in place',
  ui:{dev:'desk',app:'Backups',type:'list',items:['Turn on OneDrive backup for Documents and Desktop','Keep a second copy disconnected from the computer','Test restoring a file every few months']}}
 ]},

{id:'disk-encryption',cat:'devices',title:'Lost laptop, safe data',hook:'Encrypt your laptop with BitLocker or FileVault so a stolen device doesn’t mean stolen client files.',
 why:'Without encryption, anyone with a stolen laptop can pull out the drive and read every file. With encryption on, the data is unreadable without your sign-in or recovery key.',
 mins:5,device:'Windows or Mac laptop',
 video:'reel43.mp4',steps:[
 {t:'Windows: check Device encryption',d:'Open Settings, then Privacy & security, then Device encryption. If you see it, switch it on.',path:['Settings','Privacy & security','Device encryption'],done:'Windows device encryption on',
  ui:{dev:'desk',app:'Settings',url:'Privacy & security › Device encryption',type:'switch',rows:[{l:'Device encryption',s:'Helps protect your data if the device is lost',from:false,to:true}]}},
 {t:'Windows Pro: turn on BitLocker',d:'If Device encryption isn’t listed, search Start for Manage BitLocker and click Turn on BitLocker for the C: drive.',path:['Start','Manage BitLocker','Turn on BitLocker'],done:'BitLocker on',
  ui:{dev:'desk',app:'BitLocker Drive Encryption',type:'menu',title:'Operating system drive',items:['C: BitLocker off','Turn on BitLocker'],pick:'Turn on BitLocker'}},
 {t:'Save the recovery key safely',d:'When asked, save the recovery key to your Microsoft account (or your company’s Entra ID). Without it, a hardware fault can lock you out for good.',path:['BitLocker','Back up your recovery key'],done:'Recovery key saved',
  ui:{dev:'desk',app:'Back up your recovery key',type:'radio',label:'How do you want to back up your recovery key?',opts:['Save to your Microsoft account','Save to a USB flash drive','Save to a file','Print the recovery key'],from:-1,to:0}},
 {t:'Mac: turn on FileVault',d:'Open System Settings, then Privacy & Security, scroll to FileVault and click Turn On. Choose to let your iCloud account unlock the disk, or record the recovery key.',path:['System Settings','Privacy & Security','FileVault'],done:'FileVault on',
  ui:{dev:'desk',app:'System Settings',url:'Privacy & Security › FileVault',type:'switch',rows:[{l:'FileVault',s:'Encrypts the data on your disk',from:false,to:true}]}},
 {t:'Keep the key out of the laptop bag',d:'A recovery key stored with the laptop protects nothing.',path:['Recovery key'],done:'Recovery key stored separately',
  ui:{dev:'desk',app:'Recovery key',type:'list',items:['Store it in your password manager','Or in your Microsoft or Apple account','Never on a sticky note in the laptop bag']}}
 ]},

{id:'auto-updates',cat:'devices',title:'The 10-second habit: update and restart',hook:'Turn on automatic updates for Windows, Mac, iPhone, Android and apps, then restart once a week.',
 why:'Most attacks use flaws that already have a fix. Updates only protect you once they are installed, and many need a restart to finish.',
 mins:5,device:'Every device you use',
 video:'reel46.mp4',steps:[
 {t:'Windows: get updates as soon as they’re ready',d:'Open Settings, then Windows Update. Switch on Get the latest updates as soon as they’re available and install anything waiting.',path:['Settings','Windows Update'],done:'Windows updates automatic',
  ui:{dev:'desk',app:'Windows Update',type:'switch',rows:[{l:'Get the latest updates as soon as they’re available',s:'Security fixes arrive sooner',from:false,to:true}]}},
 {t:'Mac: automatic updates',d:'Open System Settings, then General, then Software Update. Click the info button next to Automatic updates and switch everything on.',path:['System Settings','General','Software Update'],done:'Mac updates automatic',
  ui:{dev:'desk',app:'Automatic updates',type:'switch',rows:[{l:'Install macOS updates',s:'Installs updates automatically',from:false,to:true},{l:'Install Security Responses and system files',s:'Urgent security fixes',from:true,to:true}]}},
 {t:'iPhone: automatic updates',d:'Open Settings, then General, then Software Update, then Automatic Updates. Switch on downloads, installs and Security Responses.',path:['Settings','General','Software Update'],done:'iPhone updates automatic',
  ui:{dev:'phone',app:'Automatic Updates',type:'switch',rows:[{l:'iOS Updates: Download',s:'',from:true,to:true},{l:'iOS Updates: Install',s:'Installs overnight while charging',from:false,to:true},{l:'Security Responses & System Files',s:'',from:true,to:true}]}},
 {t:'Android: update apps automatically',d:'In the Play Store, tap your profile picture, then Settings, Network preferences, Auto-update apps. Choose Over Wi-Fi only or Over any network.',path:['Play Store','Settings','Auto-update apps'],done:'Android apps update automatically',
  ui:{dev:'phone',app:'Auto-update apps',type:'radio',label:'Auto-update apps',opts:['Over any network','Over Wi-Fi only','Don’t auto-update apps'],from:2,to:1}},
 {t:'Restart once a week',d:'Pick a regular time, such as Friday afternoon, to restart every computer and phone so waiting updates finish.',path:['Habit'],done:'Weekly restart habit',
  ui:{dev:'desk',app:'Weekly habit',type:'list',items:['Save your work','Restart the computer and phone','Check the browser says it is up to date']}}
 ]},

/* ---------- Accounts and email ---------- */
{id:'passkeys',cat:'accounts',title:'Passkeys in 60 seconds',hook:'Replace passwords with passkeys on your Google and Microsoft accounts: nothing to remember and nothing to phish.',
 why:'A passkey signs you in with your face, fingerprint or screen lock. It only works on the real website, so a fake login page can’t steal it.',
 mins:3,device:'Phone or computer',
 video:'reel08.mp4',steps:[
 {t:'What a passkey is',d:'A passkey lives on your phone, computer or password manager and is unlocked by you.',path:['Passkeys'],done:'You know how passkeys work',
  ui:{dev:'phone',app:'Passkeys',type:'list',items:['Unlocked with face, fingerprint or PIN','Can’t be typed into a fake website','Synced by Apple, Google or your password manager']}},
 {t:'Google: create a passkey',d:'Go to myaccount.google.com, choose Security, then Passkeys and security keys, and click Create a passkey.',path:['Google Account','Security','Passkeys and security keys'],done:'Google passkey created',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/security',type:'switch',rows:[{l:'Passkey on this device',s:'Sign in with your fingerprint, face or screen lock',from:false,to:true}]}},
 {t:'Microsoft: add a passkey',d:'Go to account.microsoft.com, open Security, then Manage how I sign in, and choose Add a new way to sign in or verify, then Face, fingerprint, PIN or security key.',path:['Microsoft account','Security','Manage how I sign in'],done:'Microsoft passkey added',
  ui:{dev:'desk',app:'Microsoft account',url:'account.microsoft.com/security',type:'menu',title:'Add a new way to sign in or verify',items:['Use an app','Face, fingerprint, PIN or security key','Email a code','Text a code'],pick:'Face, fingerprint, PIN or security key'}},
 {t:'Turn them on everywhere you can',d:'Many services now offer passkeys in their security settings. Start with the accounts that matter most.',path:['Other accounts','Security settings'],done:'Passkeys added to key accounts',
  ui:{dev:'phone',app:'Where to add next',type:'list',items:['Your email account','Your password manager','Payment and shopping accounts that offer them']}},
 {t:'Keep a backup way in',d:'Keep a second sign-in method in case you lose your phone.',path:['Backup sign-in'],done:'Backup sign-in method kept',
  ui:{dev:'phone',app:'Backups',type:'list',items:['A passkey on a second device','Or an authenticator app','Recovery codes saved in your password manager']}}
 ]},

{id:'m365-authenticator',cat:'accounts',title:'Lock down Microsoft 365 with an app, not SMS',hook:'Move your Microsoft 365 sign-in from text codes to the Microsoft Authenticator app, and switch on security defaults.',
 why:'Text-message codes can be stolen through SIM swaps and fake login pages. An authenticator app with number matching is much harder to trick, and it is free.',
 mins:6,device:'Phone plus your work computer',
 video:'reel03.mp4',steps:[
 {t:'Install Microsoft Authenticator',d:'Install Microsoft Authenticator from the App Store or Play Store on your phone.',path:['App Store or Play Store','Microsoft Authenticator'],
  ui:{dev:'phone',app:'Before you start',type:'list',items:['Install Microsoft Authenticator','Allow notifications for it','Have your work computer open']}},
 {t:'Open your security info',d:'On your computer, go to mysignins.microsoft.com/security-info and click Add sign-in method.',path:['mysignins.microsoft.com','Security info','Add sign-in method'],
  ui:{dev:'desk',app:'My Sign-Ins',url:'mysignins.microsoft.com/security-info',type:'menu',title:'Security info',items:['Phone · +61 4XX XXX 123','Password · last updated 2 years ago','Add sign-in method'],pick:'Add sign-in method'}},
 {t:'Choose Microsoft Authenticator',d:'Choose Microsoft Authenticator, then scan the QR code with the app and approve the test sign-in.',path:['Add sign-in method','Microsoft Authenticator'],done:'Authenticator app added',
  ui:{dev:'desk',app:'Add a method',url:'mysignins.microsoft.com/security-info',type:'radio',label:'Which method would you like to add?',opts:['Microsoft Authenticator','Phone (text a code)','Email','Security key or passkey'],from:1,to:0}},
 {t:'Make the app your default',d:'Click Change next to Default sign-in method and choose the app notification instead of text message.',path:['Security info','Default sign-in method'],done:'App set as default sign-in',
  ui:{dev:'desk',app:'Default sign-in method',url:'mysignins.microsoft.com/security-info',type:'field',label:'Default sign-in method',from:'Phone: text a code',to:'Microsoft Authenticator: notification'}},
 {t:'Admins: switch on security defaults',d:'If you manage the business’s Microsoft 365 and don’t use Conditional Access, open the Microsoft Entra admin centre, go to Identity, Overview, Properties, Manage security defaults, and enable them.',path:['Entra admin centre','Properties','Security defaults'],done:'Security defaults on for the business',
  ui:{dev:'desk',app:'Microsoft Entra admin centre',url:'entra.microsoft.com',type:'switch',rows:[{l:'Security defaults',s:'Requires MFA for all users and blocks old sign-in methods',from:false,to:true}]}},
 {t:'Never approve a prompt you didn’t start',d:'Attackers who have your password send repeated approval prompts hoping you’ll tap Approve.',path:['Rule'],done:'You know to deny unexpected prompts',
  ui:{dev:'phone',app:'Authenticator',type:'list',items:['Only approve when you are signing in yourself','Type the number shown on your screen','Got a prompt you didn’t start? Deny it and change your password']}}
 ]},

{id:'account-sessions',cat:'accounts',title:'Kick strangers out of your account',hook:'See every device signed in to your Google and Microsoft accounts and sign out the ones you don’t know.',
 why:'Changing a password doesn’t always end sessions that are already open. Checking signed-in devices shows whether someone else is in, and signing them out cuts them off.',
 mins:4,device:'Computer or phone',
 video:'reel18.mp4',steps:[
 {t:'Google: open Your devices',d:'Go to myaccount.google.com, choose Security, then Manage all devices under Your devices.',path:['Google Account','Security','Your devices'],
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/device-activity',type:'rules',label:'Signed-in devices (examples)',items:[{l:'Pixel 8 · Sydney · this device',ok:true},{l:'Windows PC · Sydney · today',ok:true},{l:'Linux · unknown location · 3 days ago',ok:false}],ok:'Yours',bad:'Unknown',gone:'Signed out'}},
 {t:'Sign out what you don’t recognise',d:'Click the unknown device and choose Sign out. Then check Recent security activity on the Security page.',path:['Your devices','Device','Sign out'],done:'Unknown Google sessions signed out',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/security',type:'list',items:['Sign out the unknown device','Review Recent security activity','Change your password if anything looks wrong']}},
 {t:'Microsoft 365: check your devices',d:'Go to myaccount.microsoft.com and open Devices. Disable or report any device you don’t recognise to your administrator.',path:['My Account','Devices'],done:'Microsoft 365 devices checked',
  ui:{dev:'desk',app:'My Account',url:'myaccount.microsoft.com',type:'rules',label:'Devices (examples)',items:[{l:'Office laptop · Windows 11',ok:true},{l:'Unknown iPhone · added last week',ok:false}],ok:'Yours',bad:'Unknown',gone:'Reported'}},
 {t:'Sign out everywhere',d:'In My Account, open Security info and click Sign out everywhere. You will need to sign in again on your own devices.',path:['My Account','Security info','Sign out everywhere'],done:'Signed out of all Microsoft sessions',
  ui:{dev:'desk',app:'My Account',url:'myaccount.microsoft.com',type:'menu',title:'Security info',items:['Add sign-in method','Lost device? Sign out everywhere'],pick:'Lost device? Sign out everywhere'}},
 {t:'Change the password and add MFA',d:'If you found anything unknown, change the password from a trusted device and make sure MFA is on.',path:['Security','Password'],done:'Password changed and MFA checked',
  ui:{dev:'desk',app:'Account security',type:'switch',rows:[{l:'New password',s:'Unique, from your password manager',from:false,to:true},{l:'Two-step verification',s:'App or passkey',from:false,to:true}]}}
 ]},

{id:'third-party-access',cat:'accounts',title:'Apps you forgot you gave access to',hook:'Remove old apps and websites that can still read your Google, Microsoft or Facebook account.',
 why:'Every “Sign in with Google” or app you allowed to read your email or files keeps that access until you remove it. Old, abandoned apps are an easy way in.',
 mins:4,device:'Computer',
 video:'reel36.mp4',steps:[
 {t:'Google: open third-party connections',d:'Go to myaccount.google.com, choose Security, then Your connections to third-party apps & services.',path:['Google Account','Security','Third-party connections'],
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/connections',type:'rules',label:'Connected apps (examples)',items:[{l:'Xero · Sign in with Google',ok:true},{l:'Free PDF Merger · can read and delete Gmail',ok:false},{l:'Old survey tool · access to Drive',ok:false}],ok:'Keep',bad:'Remove',gone:'Removed'}},
 {t:'Remove access',d:'Click each app you don’t use and choose Delete all connections. Pay attention to anything with access to Gmail or Drive.',path:['Connection','Delete all connections'],done:'Old Google connections removed',
  ui:{dev:'desk',app:'Google Account',url:'myaccount.google.com/connections',type:'list',items:['Remove apps you don’t use','Remove anything with full Gmail access you don’t need','Keep only apps you recognise and use']}},
 {t:'Microsoft personal accounts',d:'Go to account.live.com/consent/Manage to see apps with access to your Microsoft account, and remove the ones you don’t use.',path:['account.live.com','Apps and services'],done:'Microsoft app access reviewed',
  ui:{dev:'desk',app:'Microsoft account',url:'account.live.com/consent/Manage',type:'rules',label:'Apps with access (examples)',items:[{l:'Outlook for iOS',ok:true},{l:'Calendar sync tool · not used',ok:false}],ok:'Keep',bad:'Unused',gone:'Removed'}},
 {t:'Microsoft 365 for business: admin review',d:'Ask your administrator to review Enterprise applications in the Entra admin centre and to stop staff approving unverified apps on their own.',path:['Entra admin centre','Enterprise applications'],done:'Admin review of business apps',
  ui:{dev:'desk',app:'Admin checklist',type:'list',items:['Review apps with mail and file permissions','Require admin approval for new app consents','Remove apps no one uses']}},
 {t:'Facebook: apps and websites',d:'In Facebook, open Settings & privacy, then Settings, then Apps and websites, and remove logins you don’t use.',path:['Facebook','Settings','Apps and websites'],done:'Facebook app logins cleaned up',
  ui:{dev:'phone',app:'Apps and websites',type:'rules',label:'Logged in with Facebook (examples)',items:[{l:'Event tickets site',ok:true},{l:'Quiz app from 2019',ok:false}],ok:'Keep',bad:'Old',gone:'Removed'}}
 ]},

{id:'breach-check',cat:'accounts',title:'Has your email been leaked?',hook:'Check your email addresses on Have I Been Pwned, change exposed passwords and turn on alerts.',
 why:'When a website is breached, email addresses and passwords end up on criminal lists. If you reused that password, every account that shares it is at risk.',
 mins:5,device:'Computer or phone',
 video:'reel23.mp4',steps:[
 {t:'Search your email address',d:'Go to haveibeenpwned.com, type each email address you use, and click Check.',path:['haveibeenpwned.com','Check'],
  ui:{dev:'desk',app:'Have I Been Pwned',url:'haveibeenpwned.com',type:'form',fields:[{l:'Email address',v:'you@yourbusiness.com.au'}],button:'Check'}},
 {t:'Read the results',d:'Each breach shows what was exposed. Passwords exposed means change it now on that site and anywhere you reused it.',path:['Results'],done:'Breaches checked',
  ui:{dev:'desk',app:'Have I Been Pwned',url:'haveibeenpwned.com',type:'rules',label:'Breaches (examples)',items:[{l:'Online shop (2023) · emails, names',ok:true},{l:'Forum site (2021) · emails, passwords',ok:false}],ok:'Low risk',bad:'Passwords',gone:'Changed'}},
 {t:'Change exposed and reused passwords',d:'Change the password on the breached site, then on every other account that used the same password.',path:['Password manager'],done:'Exposed passwords changed',
  ui:{dev:'desk',app:'Password clean-up',type:'list',items:['Change the breached site’s password','Change every account that reused it','Use your password manager to generate new ones']}},
 {t:'Get alerts for new breaches',d:'Click Notify me on Have I Been Pwned and confirm by email, so you hear about future breaches.',path:['haveibeenpwned.com','Notify me'],done:'Breach alerts on',
  ui:{dev:'desk',app:'Have I Been Pwned',url:'haveibeenpwned.com/NotifyMe',type:'switch',rows:[{l:'Notify me',s:'Email me when my address appears in a breach',from:false,to:true}]}},
 {t:'Run a password checkup',d:'If you save passwords in Chrome or on your phone, run Google Password Manager’s Checkup at passwords.google.com, or Apple’s Passwords app security recommendations.',path:['passwords.google.com','Checkup'],done:'Password checkup run',
  ui:{dev:'desk',app:'Google Password Manager',url:'passwords.google.com/checkup',type:'list',items:['Compromised passwords: change now','Reused passwords: change over time','Weak passwords: replace with generated ones']}}
 ]},

{id:'password-manager',cat:'accounts',title:'Set up a password manager in 3 minutes',hook:'Move your passwords into a password manager, protect it properly, and stop reusing passwords for good.',
 why:'Reused passwords are the main way one breach turns into many. A password manager creates and remembers a different password for every site, and fills it in only on the real website.',
 mins:10,device:'Computer and phone',
 video:'reel12.mp4',steps:[
 {t:'Choose a password manager',d:'Pick one your whole team can use. Business plans let you share logins safely and remove access when staff leave.',path:['Choose'],
  ui:{dev:'desk',app:'Options',type:'list',items:['Bitwarden or 1Password: work across all devices, with business plans','Apple Passwords: iPhone and Mac households','Google Password Manager: Chrome and Android households']}},
 {t:'Create a strong master passphrase',d:'Use four or more random words you will remember. This is the one password you must never reuse or write on the desk.',path:['Create account','Master password'],done:'Strong master passphrase set',
  ui:{dev:'desk',app:'Create account',type:'field',label:'Master password',from:'Company2024!',to:'four random words, like harbour lamp velvet orbit'}},
 {t:'Install the app and browser extension',d:'Install it on your phone and add the extension to each browser you use, then sign in.',path:['App store','Browser extension'],done:'App and extension installed',
  ui:{dev:'desk',app:'Install',type:'list',items:['Browser extension for Chrome, Edge or Safari','App on your phone','Turn on autofill on the phone']}},
 {t:'Import your saved passwords',d:'In Chrome, open Settings, Autofill and passwords, Google Password Manager, Settings, Export passwords. Import that file into the new manager, then delete the file.',path:['Chrome','Google Password Manager','Export passwords'],done:'Saved passwords imported',
  ui:{dev:'desk',app:'Google Password Manager',url:'chrome://password-manager/settings',type:'menu',title:'Settings',items:['Offer to save passwords','Sign in automatically','Import passwords','Export passwords'],pick:'Export passwords'}},
 {t:'Stop the browser saving passwords',d:'Back in Chrome’s password settings, switch off Offer to save passwords, so everything goes into one place.',path:['Google Password Manager','Settings'],done:'Browser password saving off',
  ui:{dev:'desk',app:'Google Password Manager',url:'chrome://password-manager/settings',type:'switch',rows:[{l:'Offer to save passwords',s:'',from:true,to:false},{l:'Sign in automatically',s:'',from:true,to:false}]}},
 {t:'Protect the vault with MFA',d:'In the password manager’s security settings, turn on two-step login with an authenticator app or passkey.',path:['Password manager','Security','Two-step login'],done:'Vault protected with MFA',
  ui:{dev:'desk',app:'Account security',type:'switch',rows:[{l:'Two-step login',s:'Authenticator app or passkey',from:false,to:true}]}}
 ]},

{id:'mygov-signin',cat:'accounts',title:'Secure your myGov sign-in',hook:'Add a stronger sign-in to myGov and learn how to spot the fake myGov messages that target tax time.',
 why:'myGov links to your tax, Medicare and Centrelink records, so criminals target it, especially around tax time. A passkey or a stronger sign-in method makes stolen passwords useless.',
 note:'myGov menu names change from time to time. If a label differs, look for “sign in options” in your profile.',
 mins:4,device:'Phone or computer',
 video:'reel27.mp4',steps:[
 {t:'Go to myGov yourself',d:'Type my.gov.au into your browser or open the myGov app. Never sign in from a link in a text or email.',path:['Browser','my.gov.au'],
  ui:{dev:'desk',app:'myGov',url:'my.gov.au',type:'list',items:['Type my.gov.au yourself, or use the myGov app','Check the address bar before signing in','Never follow a sign-in link from a message']}},
 {t:'Open your sign-in options',d:'Sign in, open your profile or account settings, and choose Sign in options.',path:['myGov','Profile','Sign in options'],
  ui:{dev:'desk',app:'myGov',url:'my.gov.au',type:'menu',title:'Profile',items:['Personal details','Sign in options','Inbox preferences','Linked services'],pick:'Sign in options'}},
 {t:'Add a passkey',d:'Choose to set up a passkey and follow the prompts. You then sign in with your face, fingerprint or device PIN.',path:['Sign in options','Passkey'],done:'myGov passkey set up',
  ui:{dev:'desk',app:'Sign in options',url:'my.gov.au',type:'switch',rows:[{l:'Passkey',s:'Sign in with face, fingerprint or device PIN',from:false,to:true},{l:'Password with SMS code',s:'Keep only as a backup',from:true,to:true}]}},
 {t:'Know what a fake looks like',d:'myGov scams copy the logo and ask you to “verify” or claim a refund.',path:['Scam check'],done:'You can spot fake myGov messages',
  ui:{dev:'phone',app:'Messages',type:'email',from:'myGov <info@mygov-au-secure.com>',reply:'info@mygov-au-secure.com',subject:'Action required: verify your account (example)',body:'Your myGov account will be <mark>suspended today</mark>. <mark>Click here</mark> to verify your details.',flags:['Urgent deadline','Sign-in link','Not a gov.au address']}},
 {t:'If you clicked or entered details',d:'Act quickly to secure the account.',path:['Response'],done:'You know what to do if you clicked',
  ui:{dev:'phone',app:'If you clicked',type:'list',items:['Change your myGov password from my.gov.au','Check linked services and your inbox for changes','Call the myGov helpdesk or IDCARE on 1800 595 160']}}
 ]},

{id:'accounting-software',cat:'accounts',title:'Lock your accounting software',hook:'Check MFA, remove old users and tighten roles in Xero or MYOB, where payments and bank details live.',
 why:'Accounting software holds bank details, payroll and supplier records. A former staff member’s login or an old adviser account is a quiet way in.',
 note:'Menu names differ between Xero, MYOB and other packages. DNA can do this review with you.',
 mins:6,device:'Computer, admin login',
 video:'reel32.mp4',steps:[
 {t:'Use an authenticator app for MFA',d:'Xero and MYOB both require two-step sign-in. Make sure yours uses an authenticator app (such as Xero Verify or Google Authenticator) rather than texts.',path:['Account settings','Security'],done:'Authenticator-based MFA in use',
  ui:{dev:'desk',app:'Login security',type:'radio',label:'Two-step authentication method',opts:['Authenticator app','SMS code'],from:1,to:0}},
 {t:'Review every user',d:'Open the user list (in Xero, Settings then Users; in MYOB Business, Settings then User access) and check each name.',path:['Settings','Users'],done:'User list reviewed',
  ui:{dev:'desk',app:'Users',type:'rules',label:'Users (examples)',items:[{l:'Owner · Adviser',ok:true},{l:'Office manager · Standard',ok:true},{l:'Former bookkeeper · Adviser',ok:false}],ok:'Current',bad:'Left',gone:'Removed'}},
 {t:'Give the least access needed',d:'Staff who only enter bills don’t need to approve payments or change bank details.',path:['User','Role'],done:'Roles reduced to what is needed',
  ui:{dev:'desk',app:'Roles',type:'list',items:['Only the owner or one adviser can change bank details','Separate who enters bills from who pays them','Payroll access only for payroll staff']}},
 {t:'Check payment and bank-detail changes',d:'Look at recent changes to supplier bank details and payment batches. Anything unexpected needs a phone check with the supplier.',path:['History','Bank details'],done:'Recent bank-detail changes checked',
  ui:{dev:'desk',app:'History and notes',type:'rules',label:'Recent changes (examples)',items:[{l:'Supplier address updated · office manager',ok:true},{l:'Supplier bank account changed · 11:48 pm',ok:false}],ok:'Expected',bad:'Check',gone:'Verified'}},
 {t:'Remove users the day they leave',d:'Add accounting software to your staff offboarding checklist.',path:['Offboarding'],done:'Offboarding includes accounting software',
  ui:{dev:'desk',app:'Offboarding',type:'list',items:['Remove access on the last day','Reassign their approval roles','Check bank feeds and connected apps they set up']}}
 ]},

/* ---------- Home and office network ---------- */
{id:'guest-wifi',cat:'network',title:'Guest Wi-Fi for visitors and smart gadgets',hook:'Put visitors, smart TVs, cameras and speakers on a separate network so they can’t reach your work computers.',
 why:'Smart gadgets rarely get security updates, and visitors’ phones can carry malware. A guest network keeps them online but away from your computers, printers and files.',
 note:'Menu names differ between router brands. Look for “Guest network” or “Guest Wi-Fi”.',
 mins:6,device:'Router admin login',
 video:'reel16.mp4',steps:[
 {t:'Open the guest network settings',d:'Log in to your router (the address and login are on its label) and open Wireless, then Guest network.',path:['Router admin','Wireless','Guest network'],
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/wireless',type:'menu',items:['Wireless settings','Wireless security','Guest network','WPS'],pick:'Guest network'}},
 {t:'Turn it on with its own name',d:'Switch on the guest network and give it a clear name, such as YourBusiness-Guest.',path:['Guest network','Enable'],done:'Guest network on',
  ui:{dev:'desk',app:'Guest network',url:'http://192.168.1.1/guest',type:'switch',rows:[{l:'Guest network (2.4 GHz)',s:'YourBusiness-Guest',from:false,to:true},{l:'Guest network (5 GHz)',s:'YourBusiness-Guest',from:false,to:true}]}},
 {t:'Set a separate password',d:'Use a different password from your main Wi-Fi, with WPA2 or WPA3 security.',path:['Guest network','Security'],done:'Separate guest password',
  ui:{dev:'desk',app:'Guest network',url:'http://192.168.1.1/guest',type:'field',label:'Guest Wi-Fi password',from:'Same as main Wi-Fi',to:'Different password, changed every few months'}},
 {t:'Block access to your network',d:'Make sure guests can’t see local devices. The option may be called isolation or “allow guests to access local network”.',path:['Guest network','Isolation'],done:'Guests isolated from your devices',
  ui:{dev:'desk',app:'Guest network',url:'http://192.168.1.1/guest',type:'switch',rows:[{l:'Allow guests to access local network',s:'Computers, printers and file shares',from:true,to:false},{l:'Allow guests to see each other',s:'',from:true,to:false}]}},
 {t:'Move your gadgets across',d:'Reconnect smart TVs, speakers, cameras and visitors to the guest network. Keep work laptops and phones on the main one.',path:['Devices'],done:'Gadgets moved to guest Wi-Fi',
  ui:{dev:'desk',app:'Which network',type:'list',items:['Guest: visitors, smart TV, speakers, cameras','Main: work laptops, work phones, printer','Change the guest password when staff leave']}}
 ]},

{id:'hotspot-vs-cafe',cat:'network',title:'Cafe Wi-Fi vs your hotspot',hook:'Use your phone’s hotspot instead of public Wi-Fi, set it up securely, and stop your phone joining open networks by itself.',
 why:'Anyone can set up a fake “Free Airport Wi-Fi” and watch what connects. Your phone’s hotspot is a private network you control.',
 mins:4,device:'Phone and laptop',
 video:'reel24.mp4',steps:[
 {t:'Why public Wi-Fi is risky',d:'Most sites use encryption, but fake hotspots can still push you to fake login pages or intercept apps that don’t.',path:['Public Wi-Fi'],
  ui:{dev:'phone',app:'Public Wi-Fi risks',type:'list',items:['Fake networks with real-sounding names','Login pages that ask for your email password','Other users on the same network can see your device']}},
 {t:'iPhone: set up Personal Hotspot',d:'Open Settings, then Personal Hotspot. Switch on Allow Others to Join and set a long Wi-Fi password.',path:['Settings','Personal Hotspot'],done:'iPhone hotspot with a strong password',
  ui:{dev:'phone',app:'Personal Hotspot',type:'field',label:'Wi-Fi Password',from:'Short default password',to:'Long passphrase only you know'}},
 {t:'Android: secure your hotspot',d:'Open Settings, then Network & internet, then Hotspot & tethering, then Wi-Fi hotspot. Choose WPA3 security if your laptop supports it.',path:['Settings','Hotspot & tethering','Wi-Fi hotspot'],done:'Android hotspot secured',
  ui:{dev:'phone',app:'Wi-Fi hotspot',type:'radio',label:'Security',opts:['WPA3-Personal','WPA2/WPA3-Personal','WPA2-Personal','None'],from:2,to:0}},
 {t:'Stop auto-joining public networks',d:'On iPhone, tap the info button next to a public network in Settings, Wi-Fi and switch off Auto-Join. On Android, turn off auto-connect for that network.',path:['Settings','Wi-Fi','Network'],done:'Auto-join off for public Wi-Fi',
  ui:{dev:'phone',app:'Airport Free Wi-Fi',type:'switch',rows:[{l:'Auto-Join',s:'Join this network automatically',from:true,to:false}]}},
 {t:'Forget networks you no longer use',d:'Remove old hotel, airport and cafe networks so your phone doesn’t connect to look-alikes.',path:['Wi-Fi','Saved networks'],done:'Old networks forgotten',
  ui:{dev:'phone',app:'Saved networks',type:'rules',label:'Saved networks (examples)',items:[{l:'Office Wi-Fi',ok:true},{l:'Hotel Guest',ok:false},{l:'Airport Free Wi-Fi',ok:false}],ok:'Keep',bad:'Old',gone:'Forgotten'}}
 ]},

{id:'smart-speakers',cat:'network',title:'Smart speakers and TVs that listen',hook:'Mute the mic, stop recordings being saved, and turn off the TV’s viewing tracking.',
 why:'Smart speakers and TVs listen for their wake word, and can keep recordings or report what you watch. A few settings limit what is kept and shared.',
 note:'Menu names change between app versions and TV brands. Look for the privacy section.',
 mins:6,device:'Alexa or Google Home app, smart TV',
 video:'reel33.mp4',steps:[
 {t:'Use the mute button',d:'Every smart speaker has a physical microphone button. Use it in meeting rooms and when discussing client matters.',path:['Speaker','Mic button'],
  ui:{dev:'phone',app:'Habits',type:'list',items:['Press mic-off in meeting rooms','Mute during calls about clients or money','Unplug speakers in rooms where you work with client files']}},
 {t:'Alexa: stop saving recordings',d:'In the Alexa app, open More, then Settings, then Alexa Privacy, then Manage Your Alexa Data. Under voice recordings choose Don’t save recordings.',path:['Alexa app','Alexa Privacy','Manage Your Alexa Data'],done:'Alexa recordings not saved',
  ui:{dev:'phone',app:'Manage Your Alexa Data',type:'radio',label:'Choose how long to save recordings',opts:['Save recordings for 3 months','Save recordings for 18 months','Save recordings until I delete them','Don’t save recordings'],from:2,to:3}},
 {t:'Alexa: delete existing history',d:'In Alexa Privacy, open Review Voice History and delete all recordings.',path:['Alexa Privacy','Review Voice History'],done:'Alexa voice history deleted',
  ui:{dev:'phone',app:'Review Voice History',type:'menu',title:'Delete recordings',items:['Today','Last 7 days','All history'],pick:'All history'}},
 {t:'Google speakers: auto-delete activity',d:'Go to myactivity.google.com, open Web & App Activity, and set auto-delete to 3 months, with voice and audio activity off.',path:['myactivity.google.com','Web & App Activity'],done:'Google speaker activity limited',
  ui:{dev:'desk',app:'Google Account',url:'myactivity.google.com',type:'switch',rows:[{l:'Include voice and audio activity',s:'',from:true,to:false},{l:'Auto-delete after 3 months',s:'',from:false,to:true}]}},
 {t:'Smart TV: turn off viewing tracking',d:'In the TV’s settings, open Privacy (or Terms & Privacy) and switch off viewing information, content recognition and interest-based ads.',path:['TV settings','Privacy'],done:'TV viewing tracking off',
  ui:{dev:'desk',app:'TV privacy settings',type:'switch',rows:[{l:'Viewing information services',s:'Shares what you watch',from:true,to:false},{l:'Interest-based advertisements',s:'',from:true,to:false},{l:'Voice recognition',s:'Only if you use voice control',from:true,to:false}]}},
 {t:'Put them on guest Wi-Fi',d:'Connect speakers and TVs to your guest network so they can’t see your work devices.',path:['Router','Guest network'],done:'Speakers and TVs on guest Wi-Fi',
  ui:{dev:'phone',app:'Network',type:'list',items:['Guest network for speakers and TVs','Main network for work devices only','See the guest Wi-Fi guide for set-up']}}
 ]},

{id:'security-cameras',cat:'network',title:'Security cameras with factory passwords',hook:'Change the default login, update the firmware, turn on 2FA and keep your cameras off the open internet.',
 why:'Cameras with factory passwords are routinely found and viewed by strangers online. They can also give attackers a foothold inside your network.',
 mins:8,device:'Camera app and router',
 video:'reel38.mp4',steps:[
 {t:'Change the default login',d:'In the camera’s app or web page, change the admin username and password from the factory values.',path:['Camera app','Device settings','Password'],done:'Camera default password changed',
  ui:{dev:'phone',app:'Camera settings',type:'field',label:'Device password',from:'admin / 123456 (factory)',to:'Unique password from your password manager'}},
 {t:'Update the firmware',d:'Check for a firmware update in the camera app and switch on automatic updates if offered.',path:['Device settings','Firmware'],done:'Camera firmware updated',
  ui:{dev:'phone',app:'Firmware',type:'switch',rows:[{l:'Automatic firmware updates',s:'Install security fixes',from:false,to:true}]}},
 {t:'Turn on 2FA for the camera account',d:'In the camera app’s account settings, switch on two-step verification, so a stolen password isn’t enough.',path:['Account','Security','Two-step verification'],done:'Camera account 2FA on',
  ui:{dev:'phone',app:'Account security',type:'switch',rows:[{l:'Two-step verification',s:'Code from an authenticator app',from:false,to:true}]}},
 {t:'Keep cameras off the open internet',d:'In your router, look for port forwarding rules pointing at the camera. Remove any you didn’t set up, and use the maker’s app for remote viewing instead.',path:['Router admin','Port forwarding'],done:'Open port forwards removed',
  ui:{dev:'desk',app:'Router admin',url:'http://192.168.1.1/nat',type:'rules',label:'Port forwarding (examples)',items:[{l:'Port 443 → server (set by IT)',ok:true},{l:'Port 554 → camera 192.168.1.40',ok:false}],ok:'Known',bad:'Unknown',gone:'Removed'}},
 {t:'Put cameras on a separate network',d:'Use the guest network, or a separate one your IT provider sets up, so a hacked camera can’t reach your computers.',path:['Network'],done:'Cameras on a separate network',
  ui:{dev:'phone',app:'Network',type:'list',items:['Cameras on the guest or IoT network','Check who has access to the camera app','Point cameras at your own property only']}}
 ]},

{id:'airdrop-quickshare',cat:'network',title:'AirDrop and Quick Share strangers',hook:'Stop strangers sending you files and pictures, and stop your phone broadcasting your name.',
 why:'Open AirDrop or Quick Share lets anyone nearby send you images or files, and a phone named after you tells people who you are. Contacts-only settings fix both.',
 mins:2,device:'iPhone or Android',
 video:'reel41.mp4',steps:[
 {t:'iPhone: AirDrop contacts only',d:'Open Settings, then General, then AirDrop, and choose Contacts Only.',path:['Settings','General','AirDrop'],done:'AirDrop set to contacts only',
  ui:{dev:'phone',app:'AirDrop',type:'radio',label:'AirDrop',opts:['Receiving Off','Contacts Only','Everyone for 10 Minutes'],from:2,to:1}},
 {t:'Android: Quick Share contacts only',d:'Open Settings, then Connected devices, then Connection preferences, then Quick Share. Under who can share with you, choose Contacts or Your devices.',path:['Settings','Connected devices','Quick Share'],done:'Quick Share set to contacts',
  ui:{dev:'phone',app:'Quick Share',type:'radio',label:'Who can share with you',opts:['Your devices','Contacts','Everyone for 10 minutes'],from:2,to:1}},
 {t:'Rename your phone',d:'On iPhone, open Settings, General, About, Name. On Android, Settings, About phone, Device name. Use something that doesn’t include your full name.',path:['Settings','About','Name'],done:'Phone renamed',
  ui:{dev:'phone',app:'Name',type:'field',label:'Device name',from:'Sarah Chen’s iPhone (example)',to:'Phone 7'}},
 {t:'Bluetooth off when not needed',d:'Switch Bluetooth off when you’re not using a headset, car or watch, especially in crowded places.',path:['Control Centre','Bluetooth'],done:'Bluetooth off when not in use',
  ui:{dev:'phone',app:'Habits',type:'list',items:['Bluetooth off in airports and crowds','Decline files from people you don’t know','Report unwanted images to the venue or police']}}
 ]},

/* ---------- Messaging and social media ---------- */
{id:'instagram-security',cat:'messaging',title:'Someone logged into your Instagram',hook:'Turn on two-factor authentication, check where you’re logged in, and learn to spot fake “Instagram” emails.',
 why:'A stolen business Instagram can be used to scam your followers or held for ransom. Two-factor authentication and a quick session check stop most takeovers.',
 mins:4,device:'Instagram app',
 video:'reel11.mp4',steps:[
 {t:'Open Password and security',d:'In Instagram, tap your profile, then the menu, then Accounts Center, then Password and security.',path:['Profile','Menu','Accounts Center','Password and security'],
  ui:{dev:'phone',app:'Password and security',type:'menu',items:['Change password','Two-factor authentication','Where you’re logged in','Login alerts','Recent emails'],pick:'Two-factor authentication'}},
 {t:'Turn on two-factor authentication',d:'Choose your account and pick Authentication app. Text messages work, but an app is safer.',path:['Two-factor authentication','Method'],done:'Instagram 2FA with an app',
  ui:{dev:'phone',app:'Two-factor authentication',type:'radio',label:'Choose your security method',opts:['Authentication app (recommended)','SMS or WhatsApp','Security key'],from:-1,to:0}},
 {t:'Check where you’re logged in',d:'Open Where you’re logged in and log out of any device or location you don’t recognise.',path:['Password and security','Where you’re logged in'],done:'Unknown Instagram sessions logged out',
  ui:{dev:'phone',app:'Where you’re logged in',type:'rules',label:'Sessions (examples)',items:[{l:'iPhone 15 · Sydney · active now',ok:true},{l:'Android · Jakarta · 2 days ago',ok:false}],ok:'Yours',bad:'Unknown',gone:'Logged out'}},
 {t:'Turn on login alerts',d:'Open Login alerts and switch on notifications and email for new logins.',path:['Password and security','Login alerts'],done:'Login alerts on',
  ui:{dev:'phone',app:'Login alerts',type:'switch',rows:[{l:'In-app notifications',s:'',from:false,to:true},{l:'Email',s:'',from:false,to:true}]}},
 {t:'Check emails really came from Instagram',d:'Open Recent emails to see what Instagram actually sent you. If a “copyright warning” or “verify your account” email isn’t listed there, it’s a scam.',path:['Password and security','Recent emails'],done:'You can check Instagram emails',
  ui:{dev:'desk',app:'Mail',type:'email',from:'Instagram Support <support@lnstagram-help.com>',reply:'support@lnstagram-help.com',subject:'Copyright violation: your account will be deleted (example)',body:'We detected <mark>copyright infringement</mark>. <mark>Appeal within 24 hours</mark> or your account will be removed.',flags:['Lookalike sender','24-hour threat','Not in Recent emails']}},
 {t:'Give staff their own access',d:'Use Meta Business Suite to give staff and agencies their own access, instead of sharing the account password.',path:['Meta Business Suite','People'],done:'Staff use their own access',
  ui:{dev:'phone',app:'Business access',type:'list',items:['Add people in Meta Business Suite','Remove agencies when the work ends','Never share the main account password']}}
 ]},

{id:'linkedin-security',cat:'messaging',title:'Fake recruiters on LinkedIn',hook:'Turn on two-step verification, tidy your visibility settings, and spot the fake recruiter and investment profiles.',
 why:'Fake recruiters use LinkedIn to send malware disguised as job tests, collect ID documents, or start investment scams. Your profile is also a source for fake emails sent in your name.',
 mins:4,device:'LinkedIn app or website',
 video:'reel29.mp4',steps:[
 {t:'Turn on two-step verification',d:'Open Settings & Privacy, then Sign in & security, then Two-step verification, and choose Authenticator app.',path:['Settings & Privacy','Sign in & security','Two-step verification'],done:'LinkedIn two-step verification on',
  ui:{dev:'desk',app:'LinkedIn',url:'linkedin.com/mypreferences',type:'switch',rows:[{l:'Two-step verification',s:'Authenticator app',from:false,to:true}]}},
 {t:'Check where you’re signed in',d:'In Sign in & security, open Where you’re signed in and end any session you don’t recognise.',path:['Sign in & security','Where you’re signed in'],done:'Unknown LinkedIn sessions ended',
  ui:{dev:'desk',app:'LinkedIn',url:'linkedin.com/mypreferences',type:'rules',label:'Active sessions (examples)',items:[{l:'Chrome on Windows · Sydney',ok:true},{l:'Unknown browser · overseas',ok:false}],ok:'Yours',bad:'Unknown',gone:'Signed out'}},
 {t:'Hide your email address',d:'In Visibility, open Who can see your email address and choose Only visible to me or 1st-degree connections.',path:['Settings & Privacy','Visibility','Email address'],done:'Email address hidden',
  ui:{dev:'desk',app:'LinkedIn',url:'linkedin.com/mypreferences',type:'radio',label:'Who can see your email address',opts:['Only visible to me','1st-degree connections','1st and 2nd-degree connections','Anyone on LinkedIn'],from:3,to:0}},
 {t:'Spot fake recruiters',d:'Fake recruiter profiles share a few tell-tale signs.',path:['Messages'],done:'You can spot fake recruiters',
  ui:{dev:'desk',app:'Red flags',type:'list',items:['New profile, few connections, stock-looking photo','Moves you to WhatsApp or Telegram quickly','Asks you to install software, pay a fee or send ID early']}},
 {t:'Check verification and the company',d:'Look for LinkedIn’s verification badge, then check the job is listed on the company’s own careers page.',path:['Profile','Verification'],done:'Recruiters verified before you engage',
  ui:{dev:'desk',app:'Before you reply',type:'list',items:['Look for the verification badge','Find the job on the company’s own website','Call the company on a number from its website']}}
 ]},

{id:'facebook-page',cat:'messaging',title:'Your business Facebook page is worth stealing',hook:'Lock down who can run your Facebook page, require 2FA for everyone, and ignore fake “Meta Support” warnings.',
 why:'Hijacked business pages are sold or used to run scam ads. Most are taken by tricking an admin with a fake policy warning, or through an old agency login nobody removed.',
 mins:6,device:'Facebook and Meta Business Suite',
 video:'reel20.mp4',steps:[
 {t:'Turn on 2FA on your own account',d:'In Facebook, open Settings & privacy, then Accounts Center, then Password and security, then Two-factor authentication, and choose Authentication app.',path:['Accounts Center','Password and security','Two-factor authentication'],done:'Your Facebook 2FA on',
  ui:{dev:'phone',app:'Two-factor authentication',type:'switch',rows:[{l:'Two-factor authentication',s:'Authentication app',from:false,to:true}]}},
 {t:'Check who has access to the page',d:'In Meta Business Suite, open Settings, then People. Remove anyone who no longer works with you, and lower full control where it isn’t needed.',path:['Meta Business Suite','Settings','People'],done:'Page access cleaned up',
  ui:{dev:'desk',app:'Meta Business Suite',url:'business.facebook.com/settings',type:'rules',label:'People with access (examples)',items:[{l:'Owner · full control',ok:true},{l:'Office manager · partial access',ok:true},{l:'Former marketing agency · full control',ok:false}],ok:'Current',bad:'Old',gone:'Removed'}},
 {t:'Require 2FA for everyone',d:'In Business settings, open Security Center and set Two-factor authentication to Required for everyone.',path:['Business settings','Security Center'],done:'2FA required for everyone',
  ui:{dev:'desk',app:'Security Center',url:'business.facebook.com/settings/security',type:'radio',label:'Two-factor authentication',opts:['Off','Required for admins only','Required for everyone'],from:0,to:2}},
 {t:'Keep two trusted admins',d:'Have at least two people you trust with full control, so you can recover the page if one account is lost.',path:['People','Full control'],done:'Two trusted admins',
  ui:{dev:'desk',app:'Admins',type:'list',items:['Two trusted people with full control','Everyone else with partial access','Review the list every quarter']}},
 {t:'Ignore fake Meta warnings',d:'Scammers send “policy violation” messages that link to fake appeal forms. Real notices appear in Meta Business Suite’s Account quality section.',path:['Messages','Account quality'],done:'You can spot fake Meta warnings',
  ui:{dev:'desk',app:'Messenger',type:'email',from:'Meta Policy Team <meta.business.appeal@gmail.com>',reply:'meta.business.appeal@gmail.com',subject:'Your page will be disabled in 24 hours (example)',body:'Your page <mark>violated our policies</mark>. Submit an appeal <mark>within 24 hours</mark> using <mark>this form</mark>.',flags:['Gmail address','24-hour threat','Appeal link']}}
 ]},

/* ---------- Scams that target your money ---------- */
{id:'ato-scams',cat:'scams',title:'The ATO is not texting you a link',hook:'Spot fake ATO and myGov messages, check what’s real by signing in yourself, and know where to report.',
 why:'Tax time brings waves of fake “refund” and “debt” messages that copy the ATO’s look. The ATO doesn’t send links to sign in, so the link itself is the giveaway.',
 mins:3,device:'Anyone with a phone',doneTitle:'Your ATO scam checklist',
 video:'reel07.mp4',steps:[
 {t:'Recognise the fake',d:'Scam messages promise a refund or threaten a debt or arrest, and include a link.',path:['Messages','New text'],done:'You can recognise fake ATO messages',
  ui:{dev:'phone',app:'Messages',type:'email',from:'ATO',reply:'+61 4XX XXX XXX',subject:'Text message (example)',body:'Your tax refund of $1,286.40 is <mark>ready to claim</mark>. Verify now at <mark>ato-refund-claim.com</mark> <mark>within 24 hours</mark>.',flags:['Refund bait','Not ato.gov.au','Deadline']}},
 {t:'Check by signing in yourself',d:'Type my.gov.au yourself or open the ATO app. If there is real news, it will be in your myGov inbox or ATO online services.',path:['my.gov.au','Inbox'],done:'You check by signing in yourself',
  ui:{dev:'phone',app:'Check it yourself',type:'list',items:['Open the myGov app or type my.gov.au','Look in your myGov inbox','Never use the link or number in the message']}},
 {t:'Call the ATO on its real number',d:'Not sure? Call the ATO on 13 28 61 (individuals) or the number on ato.gov.au. You can also ask DNA.',path:['Phone','ATO'],done:'You know the ATO’s real number',
  ui:{dev:'phone',app:'Who to call',type:'list',items:['ATO individuals: 13 28 61','Your DNA accountant','Never a number given in the message']}},
 {t:'Report it',d:'Forward fake ATO emails to ReportEmailFraud@ato.gov.au and report scam texts at scamwatch.gov.au. Then delete them.',path:['Report','Delete'],done:'You know where to report',
  ui:{dev:'phone',app:'Report',type:'list',items:['Emails: ReportEmailFraud@ato.gov.au','Texts and calls: scamwatch.gov.au','Delete the message afterwards']}},
 {t:'Gave details already?',d:'Move quickly to limit the damage.',path:['Response'],done:'You know what to do if you gave details',
  ui:{dev:'phone',app:'If you gave details',type:'list',items:['Call the ATO on 13 28 61 and tell them','Change your myGov password from my.gov.au','Call IDCARE on 1800 595 160 for identity help']}}
 ]},

{id:'qr-scams',cat:'scams',title:'QR codes that steal',hook:'Spot fake QR codes on parking meters, invoices and parcel cards before they take you to a payment page.',
 why:'Criminals stick their own QR codes over real ones, or put them in emails, because a QR code hides the web address until you scan it.',
 mins:3,device:'Phone',doneTitle:'Your QR code rules',
 video:'reel17.mp4',steps:[
 {t:'Check for a sticker over the code',d:'On parking meters, posters and menus, feel for a sticker on top of the printed code.',path:['Before you scan'],done:'You check for stickers',
  ui:{dev:'phone',app:'Look first',type:'list',items:['A sticker on top of the printed code','A code in an odd place, like a pole near the meter','Damaged or peeling labels']}},
 {t:'Read the address before you open it',d:'Your camera shows the web address before opening it. Check it belongs to the real business or council.',path:['Camera','Preview'],done:'You read the address first',
  ui:{dev:'phone',app:'Camera',type:'email',from:'QR code link',reply:'Preview before opening',subject:'Scanned on a parking meter (example)',body:'Open <mark>citypark-pay-now.info</mark> to pay for parking. Council website would end in <mark>.nsw.gov.au</mark>.',flags:['Unknown domain','Not the council’s site']}},
 {t:'Use the official app instead',d:'For parking, tolls and bills, pay through the official app or website you already use.',path:['Official app'],done:'You pay through official apps',
  ui:{dev:'phone',app:'Safer ways to pay',type:'list',items:['The council’s or operator’s official app','Your bank’s bill-pay (BPAY) details from a real bill','Typing the address yourself']}},
 {t:'Be wary of QR codes in emails and cards',d:'A QR code in an email or a “missed delivery” card is a common way to get you off your computer’s security and onto a phone.',path:['Email','Parcel card'],done:'You treat emailed QR codes as suspicious',
  ui:{dev:'desk',app:'Mail',type:'email',from:'IT Support <it-helpdesk@yourbusiness-mail.com>',reply:'it-helpdesk@yourbusiness-mail.com',subject:'Your MFA expires today: scan to renew (example)',body:'<mark>Scan the QR code</mark> with your phone to keep access to your mailbox. <mark>Expires today</mark>.',flags:['QR code login','Urgency','Fake IT domain']}},
 {t:'Scanned and paid?',d:'If you entered card details on a page from a QR code, act straight away.',path:['Response'],done:'You know what to do if you paid',
  ui:{dev:'phone',app:'If you paid',type:'list',items:['Call your bank and cancel the card','Report it to the business or council','Report at scamwatch.gov.au']}}
 ]},

{id:'deepfake-voice',cat:'scams',title:'Your boss’s voice, cloned',hook:'AI can copy a voice from a short clip. Agree a code word and a call-back rule before someone uses it on your team.',
 why:'Criminals use AI to copy the voice of a director or family member and call asking for an urgent payment or gift cards. A simple rule agreed in advance beats even a perfect copy.',
 mins:3,device:'Owners and finance staff',doneTitle:'Your voice-scam rules',
 video:'reel13.mp4',steps:[
 {t:'Know the pattern',d:'These calls follow the same script.',path:['The call'],done:'You know the pattern',
  ui:{dev:'phone',app:'Incoming call',type:'list',items:['A familiar voice, often “on the road” or noisy','An urgent payment, transfer or gift cards','“Don’t tell anyone, I’ll explain later”']}},
 {t:'Agree a code word',d:'Pick a word or question only your team (or family) knows. Anyone asking for money by phone must give it.',path:['Team rule'],done:'Code word agreed',
  ui:{dev:'phone',app:'Team rule',type:'field',label:'Payment code word',from:'No check at all',to:'A shared word known only to the team'}},
 {t:'Hang up and call back',d:'End the call and ring the person back on the number you already have. A real boss won’t mind.',path:['Call back'],done:'Call-back rule in place',
  ui:{dev:'phone',app:'Call-back rule',type:'list',items:['Hang up, even if it sounds right','Call back on the saved number','Check with a second person before paying']}},
 {t:'Make urgent payments slower',d:'Agree that no payment requested by phone, text or chat goes out without the same checks as any other payment.',path:['Payment process'],done:'No exceptions for urgent requests',
  ui:{dev:'desk',app:'Payment process',type:'list',items:['Two-person approval for every new payee','No gift-card purchases for “the boss”','Urgent requests get the same checks']}},
 {t:'Limit your voice online',d:'Long public videos and voicemail greetings give scammers samples. Keep the useful ones, but think about it.',path:['Online'],done:'Public voice samples reviewed',
  ui:{dev:'phone',app:'Lower the risk',type:'list',items:['Use a standard voicemail greeting','Keep personal and family details off public profiles','Tell staff this scam exists']}}
 ]},

{id:'ai-chatbots',cat:'scams',title:'What not to paste into an AI chatbot',hook:'Keep client data, TFNs and passwords out of public AI tools, and switch off training on your chats.',
 why:'Free AI chatbots may keep what you type and use it to improve their models. Pasting client records into them can breach your privacy duties and client trust.',
 mins:3,device:'Anyone using AI at work',doneTitle:'Your AI rules',
 video:'reel26.mp4',steps:[
 {t:'Never paste these',d:'Treat a public chatbot like a stranger’s inbox.',path:['Rule'],done:'You know what not to paste',
  ui:{dev:'desk',app:'Never paste',type:'list',items:['Tax file numbers, licence or passport details','Client names with financial or health information','Passwords, bank details or contracts under NDA']}},
 {t:'Turn off training on your chats',d:'In ChatGPT, open Settings, then Data controls, and switch off Improve the model for everyone. Other tools have similar settings.',path:['ChatGPT','Settings','Data controls'],done:'Chat training off',
  ui:{dev:'desk',app:'Settings',url:'chatgpt.com',type:'switch',rows:[{l:'Improve the model for everyone',s:'Allow your content to be used to train models',from:true,to:false}]}},
 {t:'Use business accounts for work',d:'Business versions of AI tools, such as Microsoft 365 Copilot with your work account, keep your data under business terms.',path:['Work account'],done:'Work AI used through business accounts',
  ui:{dev:'desk',app:'Better options',type:'list',items:['AI tools signed in with your work account','Business plans with data protections','Remove names before asking for help with a document']}},
 {t:'Check what it tells you',d:'AI can state wrong facts with confidence, including tax rules and deadlines.',path:['Answers'],done:'AI answers are checked',
  ui:{dev:'desk',app:'Before you rely on it',type:'list',items:['Check tax and legal facts with DNA or the source','Don’t send AI-written advice to clients unchecked','Watch for invented figures and references']}},
 {t:'Write a one-page AI policy',d:'Tell staff which tools are allowed and what can go into them. DNA can help draft it.',path:['Policy'],done:'AI policy in place',
  ui:{dev:'desk',app:'AI policy',type:'list',items:['Approved tools and accounts','What data must never go in','Who to ask when unsure']}}
 ]},

/* ---------- Owner briefings ---------- */
{id:'cost-of-attack',cat:'briefings',title:'What a cyber attack really costs a small business',hook:'The latest Australian figures, where the money goes, and what to put in place before it happens to you.',
 why:'ASD’s ACSC collects cost figures from businesses that report cybercrime. They help size the risk against what prevention costs.',
 mins:3,device:'Owners and managers',doneTitle:'What to put in place',
 video:'reel30.mp4',steps:[
 {t:'The average reported cost',d:'Average self-reported cost of cybercrime per report, ASD’s ACSC Annual Cyber Threat Report 2025–26.',path:['ASD’s ACSC','2025–26'],done:'You know the average costs',
  ui:{dev:'desk',app:'Average cost per report',type:'list',items:['Small business: $55,400','Medium business: $141,300','Large business: $148,100']}},
 {t:'Where the money goes',d:'Reported losses are only part of it. Most of the cost is time and lost trading.',path:['Costs'],done:'You know where costs come from',
  ui:{dev:'desk',app:'Typical costs',type:'list',items:['Money paid to the wrong account','Days without email, files or systems','Recovery, legal advice and notifying clients']}},
 {t:'What it does to cash flow',d:'Lost payments and downtime land at the same time, often near payroll or BAS deadlines.',path:['Cash flow'],done:'Cash-flow impact understood',
  ui:{dev:'desk',app:'Cash flow',type:'list',items:['A month’s supplier payments can go in one fake invoice','Staff still need paying while systems are down','Lenders and the ATO still expect payments on time']}},
 {t:'What lowers the risk most',d:'A handful of controls stop most attacks on small businesses.',path:['Controls'],done:'Core controls listed',
  ui:{dev:'desk',app:'Biggest wins',type:'list',items:['MFA on email, banking and accounting software','Call-back checks on bank-detail changes','Backups that are separate from your computers']}},
 {t:'Plan for the bad day',d:'Know who to call and keep the numbers somewhere you can reach without your computer.',path:['Plan'],done:'Incident plan in place',
  ui:{dev:'desk',app:'Your plan',type:'list',items:['Bank fraud line and insurer details','Australian Cyber Security Hotline: 1300 CYBER1','DNA Cyber: 02 9064 4400']}}
 ]},

{id:'ransomware-reporting',cat:'briefings',title:'Ransomware: do you have to report a payment?',hook:'Who must report a ransomware or extortion payment, what counts, and the 72-hour deadline.',
 why:'Since 30 May 2025, businesses above a turnover threshold must report ransomware and cyber extortion payments to ASD. Most small businesses are exempt, but many DNA clients are above it.',
 note:'This is a summary, not legal advice. DNA can confirm whether the rules apply to you.',
 mins:3,device:'Owners and directors',doneTitle:'Reporting at a glance',
 video:'reel35.mp4',steps:[
 {t:'Does it apply to you?',d:'The rule covers businesses carrying on business in Australia with annual turnover over $3 million in the previous financial year, and critical infrastructure entities.',path:['Who'],done:'You know whether it applies',
  ui:{dev:'desk',app:'Who must report',type:'list',items:['Turnover over $3 million last financial year','Responsible entities for critical infrastructure','Smaller businesses are exempt']}},
 {t:'What triggers a report',d:'A report is needed when you, or someone on your behalf, makes a payment or gives a benefit to someone demanding it after a cyber incident.',path:['Trigger'],done:'You know what triggers a report',
  ui:{dev:'desk',app:'What counts',type:'list',items:['A ransom paid to unlock systems','A payment to stop data being published','A payment made for you by an insurer or adviser']}},
 {t:'The 72-hour deadline',d:'The report must reach ASD within 72 hours of making the payment, or of finding out it was made.',path:['Deadline'],done:'You know the 72-hour deadline',
  ui:{dev:'desk',app:'Timeline',type:'list',items:['Payment made (or you learn of it)','Report to ASD within 72 hours','Civil penalties can apply for missing it']}},
 {t:'How to report',d:'Use the ransomware payment report form on cyber.gov.au.',path:['cyber.gov.au','Report'],done:'You know how to report',
  ui:{dev:'desk',app:'The report covers',type:'list',items:['Your business details','The incident and its impact','The demand and the payment made']}},
 {t:'Talk to us before paying',d:'Paying doesn’t guarantee data back or deleted. Call your insurer and DNA Cyber before any decision.',path:['Before paying'],done:'Advice sought before paying',
  ui:{dev:'phone',app:'Before you pay',type:'list',items:['Call your insurer','Call DNA Cyber: 02 9064 4400','Report to ASD: 1300 CYBER1']}}
 ]},

{id:'aml-tranche2',cat:'briefings',title:'AML/CTF tranche 2: new privacy duties',hook:'From 1 July 2026, accountants, lawyers, conveyancers and real estate agents handle customer ID under the Privacy Act. Here’s what that means.',
 why:'Tranche 2 entities must collect and keep customer identification for AML/CTF purposes. That information is covered by the Australian Privacy Principles even if your business was small-business exempt.',
 note:'This is a summary, not legal advice. AUSTRAC and the OAIC publish the full rules.',
 mins:4,device:'Professional firms and agents',doneTitle:'Your tranche 2 checklist',
 video:'reel44.mp4',steps:[
 {t:'Who is covered',d:'From 1 July 2026, these businesses provide AML/CTF designated services.',path:['Tranche 2 entities'],done:'You know who is covered',
  ui:{dev:'desk',app:'Tranche 2 entities',type:'list',items:['Real estate agents, buyer’s agents and property developers','Lawyers and conveyancers','Accountants, trust and company service providers, and dealers in precious metals and stones']}},
 {t:'What changes for privacy',d:'Personal information you handle for AML/CTF purposes must be managed under the Australian Privacy Principles, even if you were small-business exempt. The OAIC estimates over 100,000 small businesses are affected.',path:['Privacy Act'],done:'Privacy duties understood',
  ui:{dev:'desk',app:'What changes',type:'list',items:['Customer ID records fall under the Privacy Act','You need a privacy policy covering them','Data breaches involving them may need to be notified']}},
 {t:'Store ID documents securely',d:'Passports, licences and ID scans are what criminals want most.',path:['Storage'],done:'ID documents stored securely',
  ui:{dev:'desk',app:'Secure storage',type:'list',items:['Keep ID in one secure system, not in email','Limit access to the staff who need it','Encrypt laptops and use MFA everywhere']}},
 {t:'Keep only what you must',d:'Set a retention period that meets AML/CTF record-keeping rules, then destroy records securely.',path:['Retention'],done:'Retention and destruction set',
  ui:{dev:'desk',app:'Retention',type:'list',items:['Know how long each record must be kept','Delete copies in inboxes and downloads','Destroy records securely when the time is up']}},
 {t:'Plan for a breach',d:'Know how you would assess and report a breach involving customer ID.',path:['Breach plan'],done:'Breach plan ready',
  ui:{dev:'desk',app:'Breach plan',type:'list',items:['Who decides if harm is likely','How to notify the OAIC and customers','DNA Cyber on call: 02 9064 4400']}}
 ]},

{id:'essential-eight',cat:'briefings',title:'Essential Eight in plain English',hook:'The eight controls ASD recommends to stop most attacks, explained for business owners in one minute each.',
 why:'The Essential Eight is ASD’s baseline for protecting Windows-based networks. Insurers, auditors and larger clients increasingly ask how far along you are.',
 mins:8,device:'Owners and IT contacts',doneTitle:'The Essential Eight',
 video:'reel21.mp4',steps:[
 {t:'1. Patch applications',d:'Update browsers, Office, PDF readers and other apps quickly, and remove apps that are no longer supported.',path:['Essential Eight','Patch applications'],done:'Patch applications',
  ui:{dev:'desk',app:'Patch applications',type:'list',items:['Automatic updates on','Critical fixes within 48 hours','Remove unsupported software']}},
 {t:'2. Patch operating systems',d:'Keep Windows, macOS and phones up to date, and replace devices that no longer get updates.',path:['Essential Eight','Patch operating systems'],done:'Patch operating systems',
  ui:{dev:'desk',app:'Patch operating systems',type:'list',items:['Windows and macOS updates automatic','Phones on current versions','Replace devices that are out of support']}},
 {t:'3. Multi-factor authentication',d:'Require a second factor for email, remote access, banking and important systems.',path:['Essential Eight','MFA'],done:'Multi-factor authentication',
  ui:{dev:'desk',app:'Multi-factor authentication',type:'switch',rows:[{l:'Email and Microsoft 365',s:'',from:false,to:true},{l:'Remote access and VPN',s:'',from:false,to:true},{l:'Banking and accounting software',s:'',from:false,to:true}]}},
 {t:'4. Restrict administrative privileges',d:'Day-to-day accounts should not be administrators. Keep admin accounts separate and few.',path:['Essential Eight','Admin privileges'],done:'Restrict administrative privileges',
  ui:{dev:'desk',app:'Admin rights',type:'rules',label:'Accounts (examples)',items:[{l:'IT admin account · used only for changes',ok:true},{l:'Receptionist · local administrator',ok:false}],ok:'OK',bad:'Too much',gone:'Removed'}},
 {t:'5. Application control',d:'Only approved programs can run, so a downloaded malicious file is blocked.',path:['Essential Eight','Application control'],done:'Application control',
  ui:{dev:'desk',app:'Application control',type:'list',items:['List the programs the business needs','Block everything else from running','Review the list when software changes']}},
 {t:'6. Restrict Microsoft Office macros',d:'Block macros from the internet and only allow ones your business actually needs and trusts.',path:['Essential Eight','Office macros'],done:'Restrict Office macros',
  ui:{dev:'desk',app:'Macro settings',type:'radio',label:'Macro settings',opts:['Enable all macros','Disable with notification','Block macros from the internet; allow trusted only'],from:1,to:2}},
 {t:'7. User application hardening',d:'Turn off risky features in browsers and Office, such as old plug-ins and ads, and keep security settings on.',path:['Essential Eight','App hardening'],done:'User application hardening',
  ui:{dev:'desk',app:'Hardening',type:'list',items:['Browsers block ads and old plug-ins','Office blocks embedded objects from the internet','Users can’t turn security settings off']}},
 {t:'8. Regular backups',d:'Back up important data regularly, keep copies disconnected, and test restoring.',path:['Essential Eight','Backups'],done:'Regular backups',
  ui:{dev:'desk',app:'Backups',type:'list',items:['Daily backups of key data','A copy offline or immutable','Test a restore every quarter']}}
 ]},

{id:'insurer-questions',cat:'briefings',title:'What your cyber insurer will ask you',hook:'The controls insurers commonly ask about at renewal, and how to answer yes before the form arrives.',
 why:'Cyber insurance forms ask detailed questions about your security. A “no” can raise the premium, add exclusions or mean no cover at all, and a wrong “yes” can put a claim at risk.',
 note:'Questions vary by insurer and policy. Answer accurately; DNA can help you check before you sign.',
 mins:4,device:'Owners renewing cover',doneTitle:'Ready for renewal',
 video:'reel42.mp4',steps:[
 {t:'MFA on email and remote access',d:'Almost every form asks whether MFA is on for email, remote access and admin accounts.',path:['Question 1'],done:'MFA on email and remote access',
  ui:{dev:'desk',app:'Insurer question',type:'radio',label:'Is MFA enforced for email and remote access?',opts:['No','Partly','Yes, for all users'],from:1,to:2}},
 {t:'Backups kept separate and tested',d:'Insurers want backups that ransomware can’t reach, and proof you can restore.',path:['Question 2'],done:'Backups separate and tested',
  ui:{dev:'desk',app:'Insurer question',type:'radio',label:'Are backups offline or immutable, and tested?',opts:['No backups','Backups, not tested','Offline or immutable, tested this year'],from:1,to:2}},
 {t:'Endpoint protection (EDR)',d:'Many insurers ask for endpoint detection and response on every computer, not only basic antivirus.',path:['Question 3'],done:'EDR on every computer',
  ui:{dev:'desk',app:'Insurer question',type:'radio',label:'Do all endpoints run EDR?',opts:['Basic antivirus only','EDR on some devices','EDR on all devices, monitored'],from:0,to:2}},
 {t:'Email filtering and staff training',d:'Expect questions about filtering phishing email and how often staff are trained.',path:['Question 4'],done:'Email filtering and training in place',
  ui:{dev:'desk',app:'Insurer questions',type:'switch',rows:[{l:'Advanced email filtering',s:'Blocks phishing and malicious attachments',from:false,to:true},{l:'Staff awareness training',s:'At least yearly, with phishing tests',from:false,to:true}]}},
 {t:'Patching and an incident plan',d:'Most forms ask how quickly you patch and whether you have a written incident response plan.',path:['Question 5'],done:'Patching and incident plan ready',
  ui:{dev:'desk',app:'Insurer questions',type:'list',items:['Critical patches applied within days','A written incident response plan','A named contact for incidents']}}
 ]},

{id:'staff-offboarding',cat:'briefings',title:'When a staff member leaves',hook:'The offboarding checklist that closes every account, device and shared password on their last day.',
 why:'Former staff accounts are a common way in, whether through an old password, a forgotten forwarding rule or a shared login nobody changed.',
 mins:5,device:'Owners and office managers',doneTitle:'Offboarding done',
 video:'reel39.mp4',steps:[
 {t:'Disable accounts on the last day',d:'Disable their Microsoft 365 or Google account at the end of their final day, not weeks later.',path:['Admin centre','Users'],done:'Accounts disabled',
  ui:{dev:'desk',app:'Admin centre',type:'switch',rows:[{l:'Account sign-in allowed',s:'Former staff member',from:true,to:false},{l:'Signed out of all sessions',s:'',from:false,to:true}]}},
 {t:'Keep their mailbox, not their access',d:'Convert the mailbox to a shared mailbox or delegate it to their manager, and check it for forwarding rules.',path:['Mailbox','Delegation'],done:'Mailbox handed over',
  ui:{dev:'desk',app:'Mailbox',type:'list',items:['Give the manager access to the mailbox','Set an out-of-office pointing to a colleague','Remove any forwarding rules']}},
 {t:'Collect and wipe devices',d:'Get back laptops, phones and keys. Remove work data from personal phones they used for email.',path:['Devices'],done:'Devices collected and wiped',
  ui:{dev:'desk',app:'Devices',type:'list',items:['Collect laptop, phone, keys and security tokens','Remove work accounts from personal phones','Reset devices before reissuing']}},
 {t:'Change shared passwords',d:'Change any password they knew: Wi-Fi, alarm codes, shared logins and social media.',path:['Shared passwords'],done:'Shared passwords changed',
  ui:{dev:'desk',app:'Shared passwords',type:'rules',label:'Shared logins (examples)',items:[{l:'Office Wi-Fi',ok:false},{l:'Instagram business login',ok:false},{l:'Alarm code',ok:false}],bad:'They knew it',gone:'Changed'}},
 {t:'Remove them from every system',d:'Go beyond email: banking, accounting, payroll, CRM and supplier portals.',path:['Other systems'],done:'Removed from all systems',
  ui:{dev:'desk',app:'Systems',type:'list',items:['Online banking and payment approvals','Xero or MYOB, payroll and CRM','Domain, website and social media admin']}}
 ]},

{id:'why-accountant',cat:'briefings',title:'Why your accountant cares about your cyber security',hook:'A cyber incident is a financial event. Here’s how it hits your cash, your records and your obligations, and where DNA helps.',
 why:'DNA Cyber sits inside a chartered accounting firm because the damage from an attack shows up in the numbers: lost payments, disrupted trading, missing records and reporting duties.',
 mins:3,device:'DNA clients',doneTitle:'How DNA helps',
 video:'reel47.mp4',steps:[
 {t:'It hits cash first',d:'Payment-redirection fraud and downtime cost money straight away.',path:['Cash'],done:'Cash impact understood',
  ui:{dev:'desk',app:'Cash',type:'list',items:['Supplier payments sent to criminals','Invoices not issued while systems are down','Costs to recover systems and data']}},
 {t:'It puts your records at risk',d:'Tax, payroll and client records need to be complete and available.',path:['Records'],done:'Record risks understood',
  ui:{dev:'desk',app:'Records',type:'list',items:['Lost or encrypted accounting data','Gaps in records for tax and audits','Restoring from backups you can trust']}},
 {t:'It brings obligations',d:'Some incidents trigger reporting or notification duties.',path:['Obligations'],done:'Obligations understood',
  ui:{dev:'desk',app:'Obligations',type:'list',items:['Notifiable data breaches','Ransomware payment reporting for larger businesses','Insurer notice requirements']}},
 {t:'Where DNA Cyber helps',d:'We protect the systems that hold your money and records, and we speak the language of your accounts.',path:['DNA Cyber'],done:'You know how DNA Cyber helps',
  ui:{dev:'desk',app:'DNA Cyber services',type:'list',items:['Managed endpoint and email security','Cyber Security Audit and Essential Eight review','Incident response with financial recovery support']}}
 ]}
);
