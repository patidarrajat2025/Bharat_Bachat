import i18n from "i18next";
import { initReactI18next } from "react-i18next";

/**
 * Central UI dictionary. The English key is intentionally the source string so
 * existing screens can be migrated without changing their business logic.
 */
const hi: Record<string, string> = {
  "Bharat Bachat":"भारत बचत","Aapki Bachat, Aapka Vikas":"आपकी बचत, आपका विकास",
  "Change temporary password":"अस्थायी पासवर्ड बदलें",
  "This is mandatory before any protected screen or API can be used.":"सुरक्षित स्क्रीन या सुविधा इस्तेमाल करने से पहले यह पासवर्ड बदलना अनिवार्य है।",
  "Current PIN / Password":"वर्तमान पिन / पासवर्ड","New PIN / Password":"नया पिन / पासवर्ड","Confirm New PIN / Password":"नए पिन / पासवर्ड की पुष्टि करें",
  "Saving…":"सहेजा जा रहा है…","Set New Password":"नया पासवर्ड सेट करें","Signing in…":"लॉगिन हो रहा है…",
  "Active group context":"सक्रिय समूह","Select group":"समूह चुनें","Open":"खोलें",
  "Share view":"शेयर दृश्य","Personal financial view":"व्यक्तिगत वित्तीय दृश्य","Choose one share or combine all active shares.":"एक शेयर चुनें या सभी सक्रिय शेयर देखें।",
  "All Active Shares":"सभी सक्रिय शेयर","Personal Money Growth":"व्यक्तिगत धन वृद्धि","Share-wise collection across active members.":"सक्रिय सदस्यों की शेयर-वार वसूली।",
  "Collected":"जमा","Pending":"बाकी","Partial":"आंशिक","Loan & Profit Snapshot":"ऋण और लाभ सारांश",
  "Active loans":"सक्रिय ऋण","Interest collected":"वसूल ब्याज","Loan repayments":"ऋण वापसी","Expenses":"खर्च",
  "Add Member":"सदस्य जोड़ें","Member":"सदस्य","Phone":"फोन","Shares":"शेयर","Status":"स्थिति","Profile":"प्रोफ़ाइल",
  "Actions":"कार्य","None":"कोई नहीं","Edit":"संपादित करें","Reset PIN":"पिन रीसेट","Photo":"फोटो","Remove Photo":"फोटो हटाएँ",
  "No members yet.":"अभी कोई सदस्य नहीं है।","Reset Credential":"क्रेडेंशियल रीसेट करें",
  "Date":"तारीख","Type":"प्रकार","Account":"खाता","Inflow":"आवक","Outflow":"जावक","Note":"नोट",
  "Member ID":"सदस्य आईडी","Name":"नाम","Total Savings":"कुल बचत","My Total Savings":"मेरी कुल बचत","My Total BC Kist":"मेरी कुल बीसी किस्त","Total regular BC installments":"कुल नियमित बीसी किस्त","Regular BC Kist + interest + my profit share":"नियमित बीसी किस्त + ब्याज + मेरा लाभ हिस्सा","Total savings minus my allocated expenses":"खर्च घटाने के बाद कुल बचत","Cash + Bank available balance":"कैश + बैंक उपलब्ध बैलेंस","Profits":"लाभ","Opening, inflows, outflows and closing balance.":"ओपनिंग, आवक, जावक और क्लोजिंग बैलेंस के साथ खाता मिलान।","Opening + Credits − Debits":"ओपनिंग + जमा − निकासी","Expected / accrued across loans":"सभी ऋणों का अपेक्षित / अर्जित ब्याज","Active Loan":"सक्रिय ऋण","Pending Interest":"बाकी ब्याज","Kist This Month":"इस महीने की किस्त",
  "Choose financial view":"वित्तीय दृश्य चुनें","All active shares or a specific share":"सभी सक्रिय शेयर या कोई एक शेयर","All shares":"सभी शेयर",
  "Custom":"कस्टम","Share PDF":"शेयर PDF","Credit/Debit":"जमा/निकासी","Running Balance":"चलता बैलेंस","Receipt":"रसीद","PDF":"PDF",
  "No transactions for this range.":"इस अवधि में कोई लेन-देन नहीं है।",
  "Post Repayment":"वापसी दर्ज करें","Advance Loan Requests":"अग्रिम ऋण अनुरोध","Approve & Create Loan":"स्वीकृत करें और ऋण बनाएँ","Reject":"अस्वीकार करें",
  "Cash":"कैश","Bank":"बैंक","Save Repayment":"वापसी सहेजें","Principal":"मूलधन","Outstanding Principal":"बाकी मूलधन",
  "Expected Interest":"अपेक्षित ब्याज","Interest Due":"बाकी ब्याज","Total Interest Remaining":"कुल शेष ब्याज","No loan history.":"ऋण इतिहास उपलब्ध नहीं है।",
  "Apply for Advance Loan":"अग्रिम ऋण के लिए आवेदन","Request History":"अनुरोध इतिहास","Submit Request":"अनुरोध भेजें",
  "Monthly Kist Collection":"मासिक किस्त वसूली","Select a member once, then post payment against any active shares.":"सदस्य चुनें और उसके सक्रिय शेयरों की किस्त दर्ज करें।",
  "Pay All Remaining":"सभी बाकी भरें","Select member":"सदस्य चुनें","Expected":"अपेक्षित","Paid":"जमा","Share":"शेयर","Payment":"भुगतान",
  "This entry":"यह प्रविष्टि","Save Share-wise Kist":"शेयर-वार किस्त सहेजें","Collection Rules":"वसूली नियम",
  "Partial payments supported":"आंशिक भुगतान उपलब्ध","Admin can collect a smaller amount now and the remaining balance later.":"एडमिन अभी कम राशि ले सकता है और बाकी बाद में ले सकता है।",
  "Duplicate protection":"डुप्लीकेट सुरक्षा","Payment date":"भुगतान तारीख","Interest / Penalty Inflow":"ब्याज / जुर्माना आवक",
  "Interest":"ब्याज","Penalty":"जुर्माना","Group":"समूह","Borrowers currently active":"वर्तमान सक्रिय उधारकर्ता","Group Active Account Balance":"समूह सक्रिय खाता बैलेंस","Save Inflow":"आवक सहेजें",
  "Add Expense":"खर्च जोड़ें","Select":"चुनें","Other":"अन्य","Bill / Receipt proof":"बिल / रसीद प्रमाण","Save Expense":"खर्च सहेजें",
  "Add":"जोड़ें","Expense History":"खर्च इतिहास","Category":"श्रेणी","Amount":"राशि","Proof":"प्रमाण","View":"देखें",
  "Time":"समय","Actor":"कर्ता","Action":"कार्य","Entity":"रिकॉर्ड","Reference":"संदर्भ",
  "Create Loan":"ऋण बनाएँ","New":"नया","Pending Requests":"लंबित अनुरोध","Approve":"स्वीकृत करें","Create & Disburse Loan":"ऋण बनाएँ और जारी करें",
  "Groups":"समूह","Admins":"एडमिन","BC Groups / Tenants":"BC समूह / टेनेंट","Create Group":"समूह बनाएँ","Kist Setting":"किस्त सेटिंग",
  "Logo":"लोगो","Group Admins":"समूह एडमिन","Create Admin":"एडमिन बनाएँ","Admin":"एडमिन","Security":"सुरक्षा",
  "Reset Password":"पासवर्ड रीसेट","Save Kist Setting":"किस्त सेटिंग सहेजें","Reset Admin Credential":"एडमिन क्रेडेंशियल रीसेट करें",
  "Dashboard":"डैशबोर्ड","Members":"सदस्य","Financial Register":"वित्तीय रजिस्टर","Member Ledger":"सदस्य लेजर","Analytics":"विश्लेषण",
  "Personal Passbook":"व्यक्तिगत पासबुक","Group Loans":"समूह ऋण","Personal Loan":"व्यक्तिगत ऋण","Admin & Audit":"एडमिन और ऑडिट","Logout":"लॉगआउट",
  "Total Vault Balance":"कुल वॉल्ट बैलेंस","Cash-in-Hand":"हाथ में कैश","Bank Balance":"बैंक बैलेंस","Save":"सहेजें",
  "Monthly Contribution":"मासिक योगदान","Expense":"खर्च","Language":"भाषा","No data yet":"अभी डेटा नहीं है",
  "Good Morning":"सुप्रभात","Quick Actions":"त्वरित कार्य","Recent Activity":"हाल की गतिविधियाँ",
  "My Dashboard":"मेरा डैशबोर्ड","Your personal savings, wealth and loan snapshot":"आपकी व्यक्तिगत बचत, संपत्ति और ऋण का सारांश",
  "Operational financial overview":"वित्तीय संचालन का सारांश","Super Admin":"सुपर एडमिन",
  "Choose a BC group to open its operational dashboard":"ऑपरेशनल डैशबोर्ड खोलने के लिए BC समूह चुनें",
  "Select a group above. Global management is available from Admin & Audit.":"ऊपर समूह चुनें। वैश्विक प्रबंधन एडमिन और ऑडिट में उपलब्ध है।",
  "Group Dashboard":"समूह डैशबोर्ड",
  "Member onboarding, shares, profile images and credential control":"सदस्य, शेयर, प्रोफ़ाइल फोटो और क्रेडेंशियल प्रबंधन",
  "Digital cash book: opening balance → inflows → outflows → closing balance":"डिजिटल कैश बुक: शुरुआती बैलेंस → आवक → जावक → अंतिम बैलेंस",
  "Opening + Current":"शुरुआती + वर्तमान","Closing Balance":"अंतिम बैलेंस",
  "Savings, active loan balance and pending interest":"बचत, सक्रिय ऋण और बाकी ब्याज",
  "My Wealth Growth":"मेरी धन वृद्धि","Personal growth with share-wise analysis":"शेयर-वार व्यक्तिगत वित्तीय विश्लेषण",
  "Analytics & Wealth Growth":"विश्लेषण और धन वृद्धि","Real transaction-derived group pool and contribution trends":"वास्तविक लेन-देन और योगदान के आधार पर समूह रुझान",
  "Contributions":"योगदान","Interest + Penalty":"ब्याज + जुर्माना","Repayments":"ऋण वापसी",
  "Passbook":"पासबुक","Ledger with share filter and A4 PDF sharing":"शेयर फ़िल्टर के साथ लेजर और A4 PDF",
  "Date Range":"तारीख अवधि","From":"से","To":"तक","Credit":"जमा","Debit":"निकासी",
  "Group Loans Overview":"समूह ऋण सारांश","Active loans, repayment progress and advance-loan requests":"सक्रिय ऋण, वापसी प्रगति और अग्रिम ऋण अनुरोध",
  "Personal Loan Dashboard":"व्यक्तिगत ऋण डैशबोर्ड","Your principal, interest breakdown, repayment history and advance request":"मूलधन, ब्याज, वापसी इतिहास और अग्रिम अनुरोध",
  "Closed Loan":"बंद ऋण",
  "Admin Control & Audit":"एडमिन नियंत्रण और ऑडिट","Post share-wise Kist, manage loans, expenses and immutable audit logs":"शेयर-वार किस्त, ऋण, खर्च और ऑडिट लॉग प्रबंधन",
  "Payments":"भुगतान","Loans":"ऋण","Audit":"ऑडिट","Month":"महीना",
  "One share = one financial unit":"एक शेयर = एक वित्तीय इकाई",
  "Total Members":"कुल सदस्य","Active Members":"सक्रिय सदस्य","Total Shares":"कुल शेयर",
  "Bank Account Statement":"बैंक खाता विवरण","Cash Account Statement":"कैश खाता विवरण","Starting balance":"शुरुआती बैलेंस","Money received":"प्राप्त राशि","Money paid":"भुगतान की गई राशि","Current available balance":"वर्तमान उपलब्ध बैलेंस","Cash account statement":"कैश खाते का विवरण","Bank account statement":"बैंक खाते का विवरण","Expense ledger & payments":"खर्च लेजर और भुगतान","Earned interest & penalties":"वसूल ब्याज और जुर्माना","Earned income":"अर्जित आय","Cash account":"कैश खाता","Bank account":"बैंक खाता","Balance":"बैलेंस","Reverse Transaction":"लेन-देन रिवर्स करें",
  "My Loan Status":"मेरा ऋण स्थिति","No Active Loan":"कोई सक्रिय ऋण नहीं","principal remaining":"मूलधन बाकी",
  "You can apply for an advance loan":"आप अग्रिम ऋण के लिए आवेदन कर सकते हैं","Approved Requests":"स्वीकृत अनुरोध",
  "Net Closing Balance":"अंतिम शेष बैलेंस","Total Credits":"कुल जमा","Total Debits":"कुल निकासी",
};
Object.assign(hi, {
  "Principal Issued":"जारी मूलधन", "Vasool":"वसूल", "Closed":"बंद", "Overdue":"अतिदेय", "Loan Management":"ऋण प्रबंधन", "Create and disburse a member loan with clear repayment terms.":"स्पष्ट वापसी शर्तों के साथ सदस्य का ऋण बनाएँ और जारी करें।", "Issued":"जारी", "Loan Terms":"ऋण की शर्तें", "Loan Amount":"ऋण राशि", "Tenure in Months":"अवधि (महीनों में)", "Financial Summary":"वित्तीय सारांश", "Per month":"प्रति माह", "Principal + interest":"मूलधन + ब्याज", "Disbursement Details":"ऋण वितरण विवरण", "Account Source":"खाते का स्रोत"
  ,"Database Backups":"डेटाबेस बैकअप", "Database Backup":"डेटाबेस बैकअप", "Full database export with all collections, documents, indexes and collection options.":"सभी कलेक्शन, रिकॉर्ड, इंडेक्स और कलेक्शन विकल्पों के साथ पूरा डेटाबेस एक्सपोर्ट।", "Refresh":"रिफ्रेश", "Refreshing…":"रिफ्रेश हो रहा है…", "Google Drive":"गूगल ड्राइव", "Encryption key":"एन्क्रिप्शन कुंजी", "Scheduled backup":"निर्धारित बैकअप", "Configured":"कॉन्फ़िगर है", "Setup required":"सेटअप आवश्यक है", "Ready":"तैयार", "Disabled":"बंद", "Create backup now":"अभी बैकअप बनाएँ", "Manual downloads the ZIP to the device you're currently using. Automatic encrypts the ZIP and uploads it to Google Drive.":"मैनुअल विकल्प ZIP को इसी डिवाइस पर डाउनलोड करता है। ऑटोमैटिक विकल्प ZIP को एन्क्रिप्ट करके गूगल ड्राइव पर अपलोड करता है।", "Manual · Download here":"मैनुअल · यहाँ डाउनलोड करें", "Save ZIP to this phone or laptop":"इस फोन या लैपटॉप पर ZIP सेव करें", "Automatic · Google Drive":"ऑटोमैटिक · गूगल ड्राइव", "Encrypted cloud backup and verification":"एन्क्रिप्टेड क्लाउड बैकअप और सत्यापन", "Create & Download Full Backup":"पूरा बैकअप बनाएँ और डाउनलोड करें", "Create & Upload Full Backup":"पूरा बैकअप बनाएँ और अपलोड करें", "Creating backup…":"बैकअप बनाया जा रहा है…", "Backup downloaded to this device.":"बैकअप इस डिवाइस पर डाउनलोड हो गया।", "Backup uploaded and verified in Google Drive.":"बैकअप गूगल ड्राइव पर अपलोड और सत्यापित हो गया।", "Backup failed.":"बैकअप विफल हुआ।", "Scheduled backups run independently through Render Cron. Current schedule:":"निर्धारित बैकअप Render Cron से स्वतंत्र रूप से चलता है। वर्तमान समय-सारणी:", "Backup History":"बैकअप इतिहास", "Latest backup attempts and verification status.":"हाल के बैकअप प्रयास और सत्यापन स्थिति।", "Loading backup history…":"बैकअप इतिहास लोड हो रहा है…", "No backup runs recorded yet.":"अभी तक कोई बैकअप दर्ज नहीं हुआ।", "Google Drive backup":"गूगल ड्राइव बैकअप", "Manual device download":"डिवाइस पर मैनुअल डाउनलोड", "Collections":"कलेक्शन", "Documents":"रिकॉर्ड", "Size":"आकार", "Destination":"गंतव्य", "This device":"यह डिवाइस", "Download this backup":"यह बैकअप डाउनलोड करें", "Backup failed. Check Render logs and Google Drive credentials.":"बैकअप विफल हुआ। Render लॉग और Google Drive क्रेडेंशियल जाँचें।", "records":"रिकॉर्ड", "Verified":"सत्यापित", "Ready for download":"डाउनलोड के लिए तैयार", "Failed":"विफल", "Expired":"समाप्त", "Running":"चल रहा है"
});
const en: Record<string,string> = Object.fromEntries(Object.keys(hi).map(k=>[k,k]));

const resources = { en:{translation:en}, hi:{translation:hi} };

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("bb-settings-lang") === "hi" ? "hi" : "en",
  fallbackLng: "en",
  interpolation: { escapeValue:false },
});
export const currentLanguage = () => i18n.language === 'hi' ? 'hi' : 'en';
const hiFallback=(value:string)=>String(value??'');
export const tr = (key:string) => i18n.language==='hi' ? (hi[key] ?? hiFallback(key)) : i18n.t(key, { defaultValue:key });
export const trError = (message:string) => {
  const map:Record<string,string> = {
    "Invalid phone or password":"फोन या पासवर्ड गलत है",
    "Please check the entered information and try again.":"कृपया दर्ज की गई जानकारी जाँचें और फिर प्रयास करें।",
    "Your session has expired. Please sign in again.":"आपका सत्र समाप्त हो गया है। कृपया फिर से लॉगिन करें।",
    "You do not have permission to perform this action.":"आपको यह कार्य करने की अनुमति नहीं है।",
    "The requested record could not be found.":"माँगा गया रिकॉर्ड नहीं मिला।",
    "This change conflicts with the latest data. Refresh and try again.":"डेटा बदल गया है। रिफ्रेश करके फिर प्रयास करें।",
    "The selected file is too large.":"चुनी गई फ़ाइल बहुत बड़ी है।",
    "Some information is invalid. Please review the form.":"कुछ जानकारी गलत है। कृपया फ़ॉर्म जाँचें।",
    "Too many requests. Please wait a moment and try again.":"बहुत अधिक अनुरोध हुए हैं। कृपया थोड़ी देर बाद प्रयास करें।",
    "Something went wrong on our side. Please try again.":"हमारी ओर से कुछ समस्या हुई। कृपया फिर प्रयास करें।",
    "The server is temporarily unavailable. Please try again.":"सर्वर अभी उपलब्ध नहीं है। कृपया फिर प्रयास करें।",
    "The server took too long to respond. Please try again.":"सर्वर से जवाब आने में अधिक समय लगा। कृपया फिर प्रयास करें।",
    "Account inactive":"खाता निष्क्रिय है",
    "Authentication required":"लॉगिन आवश्यक है",
    "Invalid or expired token":"सेशन अमान्य या समाप्त हो गया है",
    "Session expired. Please login again.":"सेशन समाप्त हो गया है। कृपया फिर से लॉगिन करें।",
    "Network request failed":"नेटवर्क कनेक्शन उपलब्ध नहीं है",
    "New password and confirmation do not match.":"नया पासवर्ड और पुष्टि एक जैसी नहीं है।",
  };
  if(i18n.language !== "hi") return message;
  if(map[message]) return map[message];
  const extra:Record<string,string>={
    "Unable to generate PDF":"पीडीएफ तैयार नहीं हो सकी।",
    "Enter a payment amount for at least one share.":"कम से कम एक शेयर के लिए भुगतान राशि दर्ज करें।",
    "Enter at least one Kist amount.":"कम से कम एक किस्त राशि दर्ज करें।",
    "Enter a new expense name.":"नए खर्च का नाम दर्ज करें।",
    "Receipt upload failed.":"रसीद अपलोड नहीं हो सकी।",
    "Expense saved, but receipt upload failed.":"खर्च सहेजा गया, लेकिन रसीद अपलोड नहीं हो सकी।",
    "Something went wrong. Please reload the app.":"कुछ गलत हो गया। कृपया ऐप फिर से लोड करें।",
    "Reload":"फिर से लोड करें",
  };
  if(extra[message]) return extra[message];
  if(/^Expense saved, but receipt upload failed:/i.test(message)) return "खर्च सहेजा गया, लेकिन रसीद अपलोड नहीं हो सकी।";
  if(/^Request failed:/i.test(message)) return "अनुरोध पूरा नहीं हो सका। कृपया फिर से प्रयास करें।";
  if(/PDF/i.test(message)) return "पीडीएफ तैयार नहीं हो सकी। कृपया फिर से प्रयास करें।";
  return message;
};

// Dashboard labels. English remains the source language; Hindi is selected only when the user switches to Hindi.
Object.assign(hi, {
  "Total BC Fund":"कुल बीसी फंड","Active Account Balance":"सक्रिय खाता शेष","Cash Deposit":"नकद जमा","Bank Deposit":"बैंक जमा","Group Profit":"समूह लाभ","Active Liquid Balance":"सक्रिय उपलब्ध शेष","Cash in Hand":"हाथ में नकद","Bank Balance":"बैंक शेष","Available for Loan":"ऋण के लिए उपलब्ध","Deposit":"जमा करें","Withdraw":"निकासी","Member List":"सदस्य सूची","More":"अधिक","Show":"दिखाएँ","Hide":"छिपाएँ","View Activity":"गतिविधियाँ देखें",
  "Regular BC Kist + Total Interest + Total Penalties":"नियमित बीसी किस्त + कुल ब्याज + कुल जुर्माना","Cash + Bank currently available":"वर्तमान में उपलब्ध नकद + बैंक राशि","Cash currently held":"वर्तमान में उपलब्ध नकद","Funds currently held in bank":"बैंक में उपलब्ध राशि","Group expenses incurred":"समूह द्वारा किए गए खर्च","Interest + penalties earned":"अर्जित ब्याज + जुर्माना","Regular BC Kist + my earned profit share":"नियमित बीसी किस्त + मेरे हिस्से का अर्जित लाभ","Regular installments + active profit earned":"नियमित किस्तें + अर्जित सक्रिय लाभ","Total regular installments paid":"अब तक भुगतान की गई नियमित किस्तें","Group expenses allocated by active shares":"सक्रिय शेयरों के अनुपात में समूह खर्च","Group profit allocated by active shares":"सक्रिय शेयरों के अनुपात में समूह लाभ","Principal, interest and tenure tracking":"मूलधन, ब्याज और अवधि की निगरानी","Principal Paid":"भुगतान किया गया मूलधन","Principal Remaining":"बाकी मूलधन","Interest Paid":"भुगतान किया गया ब्याज","Interest repayment":"ब्याज वापसी","Next EMI Due":"अगली ईएमआई तारीख","My Total Value":"मेरा कुल मूल्य","My Active Balance":"मेरा सक्रिय शेष","My Expenses":"मेरा खर्च","My Profit":"मेरा लाभ","My Regular BC Kist":"मेरी नियमित बीसी किस्त","My Loan Tracker":"मेरा ऋण ट्रैकर","My Share":"मेरा शेयर","My Profit Audit":"मेरे लाभ का ऑडिट","My Calculated Expense Share":"मेरे हिस्से का गणना किया गया खर्च","Per-share formula":"प्रति-शेयर गणना","Share allocation formula":"शेयर आवंटन गणना","active shares":"सक्रिय शेयर","my shares":"मेरे शेयर","remaining":"बाकी","due":"देय","days":"दिन","months remaining":"महीने शेष","principal repaid":"मूलधन चुकाया गया",
  "Group Vault":"समूह वॉल्ट","Tap logo to change":"लोगो बदलने के लिए टैप करें","Group Account Operations":"समूह खाता संचालन","BC Member Kist":"बीसी सदस्य किस्त","Sadasya Kist":"सदस्य किस्त","Members & Shares":"सदस्य और शेयर","Interest Collected":"वसूल ब्याज","Active Loans":"सक्रिय ऋण","Kist Status":"किस्त स्थिति","Tap a status to view member-wise share reconciliation.":"स्थिति पर टैप करके सदस्य-वार शेयर मिलान देखें।","Collected":"जमा","Pending":"लंबित","Partial":"आंशिक","shares fully paid":"शेयरों की पूरी किस्त जमा","shares unpaid":"शेयरों की किस्त बाकी","shares partially paid":"शेयरों की आंशिक किस्त जमा",
  "Financial Register":"वित्तीय रजिस्टर","Bank Passbook":"बैंक पासबुक","Cash Book":"नकद बही","Expense Book":"खर्च बही","Opening Balance":"शुरुआती शेष","Total Credits":"कुल जमा","Total Debits":"कुल निकासी","Net Closing Balance":"अंतिम शेष","History Quick Filter":"इतिहास त्वरित फ़िल्टर","1M":"1 माह","3M":"3 माह","6M":"6 माह","1Y":"1 वर्ष","Passbook Table":"पासबुक विवरण","Description":"विवरण","Balance":"शेष","Download PDF / Share A4 Passbook":"पीडीएफ डाउनलोड / ए4 पासबुक साझा करें","View Universal Ledger":"संपूर्ण लेजर देखें","Open Reconciliation":"मिलान खोलें","Reconciliation Snapshot":"मिलान सारांश","Account Reconciliation":"बैंक मिलान","Opening Balance + Total Credits − Total Debits = Closing Balance":"शुरुआती शेष + कुल जमा − कुल निकासी = अंतिम शेष","Total Credits / Inflows":"कुल जमा / आवक","Total Debits / Outflows":"कुल निकासी / जावक","Inflows":"आवक","Outflows":"जावक","Credit":"जमा","Debit":"निकासी","Running Balance":"चलता शेष","Member Name":"सदस्य नाम","Reason":"कारण","Grand Total":"कुल योग","Grand Total Expenses":"कुल खर्च","Grand Total Interest Collected":"कुल वसूल ब्याज","Grand Total Profit":"कुल लाभ",
  "Active Loans Tracker":"सक्रिय ऋण ट्रैकर","Total Active Loans":"कुल सक्रिय ऋण","Total Principal":"कुल मूलधन","Total Outstanding":"कुल बकाया","Principal Issued":"जारी मूलधन","Interest collected this month":"इस माह का वसूल ब्याज","On Track":"समय पर","Due Soon":"जल्द देय","Late":"विलंबित","Overdue":"अतिदेय","Interest Rate":"ब्याज दर","Repaid":"चुकाया गया","Days remaining":"दिन शेष","Principal left":"बाकी मूलधन","Member Loan":"सदस्य ऋण",
  "Member Share & Profit Analysis":"सदस्य शेयर और लाभ विश्लेषण","Share-wise collection across active members.":"सक्रिय सदस्यों की शेयर-वार वसूली।","Share-wise reconciliation":"शेयर-वार मिलान","Member":"सदस्य","Shares":"शेयर","Share":"शेयर","Members":"सदस्य","Total Members":"कुल सदस्य","Total Shares":"कुल शेयर","Active Shares":"सक्रिय शेयर","Inactive Shares":"निष्क्रिय शेयर",
  "Loan Management":"ऋण प्रबंधन","Group Loans Overview":"समूह ऋण सारांश","Active loans, repayment progress and advance-loan requests":"सक्रिय ऋण, वापसी प्रगति और अग्रिम ऋण अनुरोध","Loan Repayment Engine":"ऋण वापसी प्रणाली","Select active loan":"सक्रिय ऋण चुनें","Active Loan Member":"सक्रिय ऋण सदस्य","Repayment Amount":"वापसी राशि","Save Loan Repayment":"ऋण वापसी सहेजें","The engine automatically calculates current-month interest, overdue penalty and then credits the remaining amount to principal. Principal is asset recovery, not profit.":"सिस्टम वर्तमान माह का ब्याज और अतिदेय जुर्माना स्वतः गणना करता है और बची राशि मूलधन में जमा करता है। मूलधन संपत्ति की वापसी है, लाभ नहीं।","Total Amount Due":"कुल देय राशि","Estimated EMI":"अनुमानित ईएमआई","Tenure (months)":"अवधि (महीने)","Monthly Loan Interest Rate (%)":"मासिक ऋण ब्याज दर (%)","Loan Repayment Due Date (day)":"ऋण वापसी देय दिन","Loan Penalty per Overdue Day (₹)":"प्रति अतिदेय दिन ऋण जुर्माना (₹)","BC Due Date (day)":"बीसी देय दिन","BC Penalty per Overdue Day (₹)":"प्रति अतिदेय दिन बीसी जुर्माना (₹)","Required Admin Approvals":"आवश्यक एडमिन अनुमोदन","Max Loan Multiplier × Share Value":"अधिकतम ऋण गुणक × शेयर मूल्य","Minimum Active Balance Reserve (₹)":"न्यूनतम सक्रिय शेष आरक्षित राशि (₹)","Minimum Loan Amount (₹)":"न्यूनतम ऋण राशि (₹)","Credit Eligibility Bar":"ऋण पात्रता संकेतक","Eligibility, live EMI preview and loan repayment tracking":"बैंक-स्तरीय पात्रता, लाइव ईएमआई अनुमान और ऋण वापसी निगरानी","Insufficient Group Funds":"समूह में पर्याप्त राशि नहीं है",
  "BC Kist Settings":"बीसी किस्त सेटिंग","Loan & Kist Settings":"ऋण और किस्त सेटिंग","Loan Settings":"ऋण सेटिंग","Live Settings":"लाइव सेटिंग","Save Configuration":"सेटिंग सहेजें","Payment":"भुगतान","Payment Date":"भुगतान तारीख","Save All Kist":"सभी किस्त सहेजें","Bulk Monthly Kist":"सभी मासिक किस्त","Collection Rules":"वसूली नियम","Duplicate protection":"डुप्लीकेट सुरक्षा","Every Kist entry is linked to the exact share ID.":"हर किस्त प्रविष्टि संबंधित शेयर आईडी से जुड़ी है।","Partial payments supported":"आंशिक भुगतान उपलब्ध है","Admin can collect a smaller amount now and the remaining balance later.":"एडमिन अभी कम राशि ले सकता है और बाकी बाद में ले सकता है।",
  "Other Interest & Other Penalty":"अन्य ब्याज और अन्य जुर्माना","Other Interest":"अन्य ब्याज","Other Penalty":"अन्य जुर्माना","Note / Reason":"नोट / कारण","Interest + Penalty":"ब्याज + जुर्माना","BC Penalties":"बीसी जुर्माना","Loan Interest":"ऋण ब्याज","Loan Penalties":"ऋण जुर्माना","Total Interest":"कुल ब्याज","Interest Due":"देय ब्याज","Total Interest Remaining":"कुल शेष ब्याज","Interest and Repayment Trend":"ब्याज और वापसी रुझान",
  "Expenses Ledger":"खर्च लेजर","Group Expenses":"समूह खर्च","Asset / Loan Outflow":"संपत्ति / ऋण जावक","Cash Outflow":"नकद जावक","Bank Outflow":"बैंक जावक","Total Asset / Loan Outflow":"कुल संपत्ति / ऋण जावक","Only loan disbursements and asset/investment payouts":"केवल ऋण वितरण और संपत्ति/निवेश भुगतान","No asset or loan outflows yet":"अभी कोई संपत्ति या ऋण जावक नहीं है",
  "Settings":"सेटिंग","Admin Control":"एडमिन नियंत्रण","Control & Audits":"नियंत्रण और ऑडिट","Super Admin Control":"सुपर एडमिन नियंत्रण","Restricted system audit trail for Super Admin only":"सिर्फ सुपर एडमिन के लिए प्रतिबंधित सिस्टम ऑडिट रिकॉर्ड","Select a group to view restricted audit records.":"प्रतिबंधित ऑडिट रिकॉर्ड देखने के लिए समूह चुनें।","Group Admin":"समूह एडमिन","Group Admins":"समूह एडमिन","Admins":"एडमिन","Credential and account lifecycle controls":"क्रेडेंशियल और खाता नियंत्रण","Manage group lifecycle, logo and Kist settings":"समूह, लोगो और किस्त सेटिंग प्रबंधित करें",
  "Search by Member ID/Name":"सदस्य आईडी/नाम से खोजें","Name / phone / ID":"नाम / फोन / आईडी","Search member":"सदस्य खोजें","All status":"सभी स्थिति","Inactive":"निष्क्रिय","No members found":"कोई सदस्य नहीं मिला","No active loans":"कोई सक्रिय ऋण नहीं है","No financial records yet":"अभी कोई वित्तीय रिकॉर्ड नहीं है","No expense records yet":"अभी कोई खर्च रिकॉर्ड नहीं है","No interest records yet":"अभी कोई ब्याज रिकॉर्ड नहीं है","No profit records yet":"अभी कोई लाभ रिकॉर्ड नहीं है","No loan history.":"ऋण इतिहास उपलब्ध नहीं है।","No group loans yet":"अभी कोई समूह ऋण नहीं है","No data yet":"अभी कोई डेटा नहीं है",
  "Choose app language":"ऐप की भाषा चुनें","Language":"भाषा","Theme":"थीम","Done":"पूर्ण","Previous":"पिछला","Next":"अगला","Close":"बंद करें","Cancel":"रद्द करें","Select":"चुनें","Choose an action":"कार्य चुनें","Open":"खोलें","View":"देखें","Edit":"संपादित करें","Delete":"हटाएँ","Save":"सहेजें","Add":"जोड़ें","New":"नया","Active":"सक्रिय","Available":"उपलब्ध","Status":"स्थिति","Type":"प्रकार","Account":"खाता","Cash":"नकद","Bank":"बैंक","Group":"समूह","Note":"नोट","Date":"तारीख","Time":"समय","Actor":"कर्ता","Entity":"रिकॉर्ड","Reference":"संदर्भ","Amount":"राशि","Category":"श्रेणी","Purpose":"उद्देश्य","Where":"कहाँ","Why":"क्यों","Source":"स्रोत","Entry":"प्रविष्टि","Entry Type":"प्रविष्टि प्रकार","Transaction":"लेन-देन","Transactions":"लेन-देन","Actions":"कार्य","Photo":"फोटो","Profile Photo":"प्रोफ़ाइल फोटो","Email":"ईमेल","Phone":"फोन","Last Name":"उपनाम","Initial Shares":"प्रारंभिक शेयर","Number of Shares":"शेयरों की संख्या",
  "Create Member":"सदस्य बनाएँ","Save Member":"सदस्य सहेजें","Edit Member":"सदस्य संपादित करें","Member Details":"सदस्य विवरण","Member actions":"सदस्य कार्य","Back to Members":"सदस्यों पर वापस जाएँ","Back to Dashboard":"डैशबोर्ड पर वापस जाएँ","Quick View":"त्वरित विवरण","View Full Ledger / History":"पूरा लेजर / इतिहास देखें","Add Transaction / Entry":"लेन-देन / प्रविष्टि जोड़ें",
  "Add Expense":"खर्च जोड़ें","Expense History":"खर्च इतिहास","Save Expense":"खर्च सहेजें","Bill / Receipt proof":"बिल / रसीद प्रमाण","No proof":"कोई प्रमाण नहीं","Download PDF":"पीडीएफ डाउनलोड करें","Download Receipt":"रसीद डाउनलोड करें","Share PDF":"पीडीएफ साझा करें","Share Receipt":"रसीद साझा करें",
  "Advance Loan Requests":"अग्रिम ऋण अनुरोध","Pending Requests":"लंबित अनुरोध","Requested Amount":"अनुरोधित राशि","Approvals":"अनुमोदन","Record Approval":"अनुमोदन दर्ज करें","Approve":"स्वीकृत करें","Reject":"अस्वीकार करें","Approve & Create Loan":"स्वीकृत करें और ऋण बनाएँ","Create & Disburse Loan":"ऋण बनाएँ और जारी करें","Create Loan":"ऋण बनाएँ","Request History":"अनुरोध इतिहास","Submit Request":"अनुरोध भेजें","Post Repayment":"वापसी दर्ज करें","EMI / Repayment Amount":"ईएमआई / वापसी राशि","Save Repayment":"वापसी सहेजें","Repayments":"वापसी",
  "System Record":"सिस्टम रिकॉर्ड","Member / Reason":"सदस्य / कारण","Opening Cash":"शुरुआती नकद","Opening Bank":"शुरुआती बैंक","Bank / Cash":"बैंक / नकद","Group / Tenant Name":"समूह / टेनेंट नाम","Unique Group Code":"अद्वितीय समूह कोड","Kist/share":"किस्त/शेयर","Monthly Kist per Share":"प्रति शेयर मासिक किस्त","Save Kist Setting":"किस्त सेटिंग सहेजें","Kist Setting":"किस्त सेटिंग","Logo":"लोगो","Upload":"अपलोड",
  "My Share Expenses":"मेरा शेयर खर्च","My Wealth Growth":"मेरी धन वृद्धि","Personal financial view":"व्यक्तिगत वित्तीय दृश्य","Personal Money Growth":"व्यक्तिगत धन वृद्धि","Compare group and personal financial growth":"समूह और व्यक्तिगत वित्तीय वृद्धि की तुलना करें","Total Contributions":"कुल योगदान","Contributions":"योगदान","Total Savings":"कुल बचत","Pending Interest":"बाकी ब्याज","Expected Interest":"अपेक्षित ब्याज","Expected":"अपेक्षित","Paid":"जमा","Paid / Remaining":"जमा / बाकी","Principal":"मूलधन","Outstanding":"बकाया",
  "A share cannot receive more than its configured monthly Kist.":"किसी शेयर में निर्धारित मासिक किस्त से अधिक राशि दर्ज नहीं की जा सकती।","Amount is outside current eligibility or reserve limit.":"राशि वर्तमान पात्रता या आरक्षित सीमा से बाहर है।","Amount is outside eligibility or reserve limit.":"राशि पात्रता या आरक्षित सीमा से बाहर है।","Enter the total EMI once. The app automatically splits interest and principal and records each part in the transaction.":"कुल ईएमआई राशि एक बार दर्ज करें। ऐप ब्याज और मूलधन को स्वतः अलग करके प्रत्येक भाग दर्ज करेगा।","PDF attachment sharing needs the secure HTTPS app. Open the deployed Bharat Bachat site on Android Chrome and the system share sheet will offer installed apps such as WhatsApp and Telegram.":"पीडीएफ साझा करने के लिए सुरक्षित HTTPS ऐप आवश्यक है। तैनात भारत बचत साइट को एंड्रॉइड क्रोम में खोलें; सिस्टम शेयर विकल्प में उपलब्ध ऐप दिखेंगे।",
  "Good Morning":"सुप्रभात","Quick Actions":"त्वरित कार्य","Recent Activity":"हाल की गतिविधियाँ","Latest Activity":"हाल की गतिविधियाँ","entries":"प्रविष्टियाँ","members":"सदस्य","Ready members":"तैयार सदस्य","Expected members":"अपेक्षित सदस्य","All Years":"सभी वर्ष","All Shares":"सभी शेयर","All shares":"सभी शेयर","Year":"वर्ष","Month":"महीना","Months":"महीने"
});

// Core navigation/auth keys kept explicit for both locales.
Object.assign(hi, {
  "Search by Member ID/Name":"सदस्य आईडी/नाम से खोजें", "All status":"सभी स्थिति", "Active":"सक्रिय", "Inactive":"निष्क्रिय", "Secondary Phone":"दूसरा फोन", "Available":"उपलब्ध", "No address":"पता उपलब्ध नहीं", "Quick View":"त्वरित विवरण", "Choose an action":"कार्य चुनें", "Save Member":"सदस्य सहेजें", "Create Member":"सदस्य बनाएँ", "will be forced to change this temporary credential at next login.":"अगली लॉगिन पर यह अस्थायी क्रेडेंशियल बदलना अनिवार्य होगा।", "Search transactions":"लेन-देन खोजें", "entries":"प्रविष्टियाँ", "No note":"नोट नहीं", "View Details":"विवरण देखें", "Active shares":"सक्रिय शेयर", "Member actions":"सदस्य के कार्य", "Add Transaction / Entry":"लेन-देन / प्रविष्टि जोड़ें", "View Full Ledger / History":"पूरा लेजर / इतिहास देखें", "Passbook Entry":"पासबुक प्रविष्टि", "No proof":"प्रमाण उपलब्ध नहीं",
  installApp:"ऐप इंस्टॉल करें", more:"और विकल्प",
  login:"लॉगिन", phone:"फोन", password:"पिन / पासवर्ड", dashboard:"डैशबोर्ड", members:"सदस्य", register:"वित्तीय रजिस्टर", ledger:"सदस्य लेजर", analytics:"विश्लेषण", passbook:"व्यक्तिगत पासबुक", loans:"समूह ऋण", personalLoan:"व्यक्तिगत ऋण", admin:"एडमिन और ऑडिट", logout:"लॉगआउट", vault:"कुल वॉल्ट बैलेंस", cash:"कैश", bank:"बैंक बैलेंस", paid:"जमा", pending:"बाकी", save:"सहेजें", addMember:"सदस्य जोड़ें", contribution:"मासिक योगदान", expense:"खर्च", applyLoan:"अग्रिम ऋण के लिए आवेदन", language:"भाषा", noData:"अभी डेटा नहीं है", tagline:"आपकी बचत, आपका विकास", appName:"भारत बचत"
});
Object.assign(hi, {
  "Primary navigation":"मुख्य नेविगेशन", "Close":"बंद करें", "Group Admin":"समूह एडमिन", "Member":"सदस्य", "Super Admin":"सुपर एडमिन",
  "per share / month":"प्रति शेयर / माह", "Operational financial overview":"वित्तीय संचालन का सारांश", "Inflows":"आवक", "Outflows":"जावक", "Inflow":"आवक", "Outflow":"जावक",
  "Savings":"बचत", "Outstanding Loan":"बकाया ऋण", "Transactions":"लेन-देन", "Viewing":"देख रहे हैं", "Kist Status":"किस्त स्थिति", "paid shares":"जमा शेयर",
  "All active shares":"सभी सक्रिय शेयर", "Share code":"शेयर कोड", "Group code":"समूह कोड", "Code":"कोड", "Kist/share":"किस्त/शेयर",
  "Tenant ID":"टेनेंट आईडी", "Expected":"अपेक्षित", "Paid":"जमा", "Principal":"मूलधन", "Interest":"ब्याज", "Active":"सक्रिय", "Inactive":"निष्क्रिय",
  "Create Group":"समूह बनाएँ", "Create Admin":"एडमिन बनाएँ", "Logo":"लोगो", "Deactivate":"निष्क्रिय करें", "Activate":"सक्रिय करें",
  "Address":"पता", "Create BC Group":"BC समूह बनाएँ", "Create Group Admin":"समूह एडमिन बनाएँ", "Edit Member":"सदस्य संपादित करें", "Email":"ईमेल",
  "First Name":"पहला नाम", "Group / Tenant Name":"समूह / टेनेंट नाम", "Last Name":"अंतिम नाम", "Member-Wise Register":"सदस्य-वार रजिस्टर",
  "Monthly Kist / Share":"मासिक किस्त / शेयर", "Months":"महीने", "Number of Shares":"शेयरों की संख्या", "Opening Bank":"प्रारंभिक बैंक बैलेंस", "Opening Cash":"प्रारंभिक कैश बैलेंस",
  "Payment Date":"भुगतान तारीख", "Primary Phone":"मुख्य फोन", "Purpose":"उद्देश्य", "Requested Amount":"अनुरोधित राशि", "Reset Group Admin Password":"समूह एडमिन पासवर्ड रीसेट करें",
  "Reset Member PIN / Password":"सदस्य पिन / पासवर्ड रीसेट करें", "Super Admin Control":"सुपर एडमिन नियंत्रण", "Temporary PIN / Password":"अस्थायी पिन / पासवर्ड",
  "Unique Group Code":"विशिष्ट समूह कोड", "e.g. Stationery":"जैसे स्टेशनरी", "Search by Member ID/Name":"सदस्य नाम/फोन से खोजें", "All status":"सभी स्थिति",
  "Secondary Phone":"दूसरा फोन", "Available":"उपलब्ध", "No address":"पता उपलब्ध नहीं", "Quick View":"त्वरित विवरण", "Choose an action":"कार्य चुनें",
  "Save Member":"सदस्य सहेजें", "Create Member":"सदस्य बनाएँ", "Search transactions":"लेन-देन खोजें", "entries":"प्रविष्टियाँ", "No note":"नोट नहीं",
  "View Details":"विवरण देखें", "Active shares":"सक्रिय शेयर", "Member actions":"सदस्य के कार्य", "Add Transaction / Entry":"लेन-देन / प्रविष्टि जोड़ें",
  "View Full Ledger / History":"पूरा लेजर / इतिहास देखें", "Passbook Entry":"पासबुक प्रविष्टि", "No proof":"प्रमाण उपलब्ध नहीं", "Latest Activity":"हाल की गतिविधियां",
  "View Activity / गतिविधियां देखें":"गतिविधियां देखें", "Previous":"पिछला", "Next":"अगला", "Year":"वर्ष", "Share":"शेयर", "All Years":"सभी वर्ष", "All Shares":"सभी शेयर",
  "Group Overall Summary":"समूह का संपूर्ण सारांश", "Total Group Fund":"कुल समूह निधि", "My Net Value":"मेरा शुद्ध मूल्य", "Member Principal Savings":"सदस्यों की मूल बचत", "Group Total Profit":"समूह का कुल लाभ", "My Principal Savings":"मेरी मूल बचत", "My Profit / Earnings Share":"मेरा लाभ / कमाई हिस्सा", "Your personal data with the consolidated group position":"आपके व्यक्तिगत डेटा के साथ समूह की समेकित स्थिति", "Group Savings":"समूह बचत", "My Savings":"मेरी बचत", "My Activity":"मेरी गतिविधि",
  "Cash Inflow":"कैश आवक", "Cash Outflow":"कैश जावक", "Personal Profile":"व्यक्तिगत जानकारी", "Savings & Shares Ledger":"बचत एवं शेयर लेजर",
  "Loan & EMI Status":"ऋण एवं किश्त स्थिति", "Activity / History":"गतिविधियां / इतिहास", "Member Details":"सदस्य विवरण", "Back to Members":"सदस्यों पर वापस जाएँ",
  "Total Shares":"कुल शेयर", "Status":"स्थिति", "Loan":"ऋण", "No purpose":"उद्देश्य नहीं", "No active loans":"कोई सक्रिय ऋण नहीं",
  "Analytics":"विश्लेषण", "Total Contributions":"कुल योगदान", "Monthly Collection vs Expenses":"मासिक संग्रह बनाम खर्च", "My Savings Growth":"मेरी बचत वृद्धि", "Balance":"बैलेंस","Reverse Transaction":"लेन-देन रिवर्स करें", "Interest and Repayment Trend":"ब्याज और ऋण-वापसी रुझान",
  "X-axis: Months · Y-axis: Amount in ₹":"X-अक्ष: महीने · Y-अक्ष: राशि ₹ में", "Settings":"सेटिंग्स", "Language":"भाषा", "Choose app language":"ऐप की भाषा चुनें",
  "Theme":"थीम", "Light or dark appearance":"लाइट या डार्क रूप", "Light":"लाइट", "Dark":"डार्क", "Primary Color":"मुख्य रंग", "Customize app accent":"ऐप का मुख्य रंग बदलें",
  "Notifications":"सूचनाएं", "Actions":"कार्य", "Profile":"प्रोफाइल", "Reset PIN":"पिन रीसेट करें", "Photo":"फोटो", "Remove Photo":"फोटो हटाएँ", "Security":"सुरक्षा", "Reset Password":"पासवर्ड रीसेट करें",
  "Kist Setting":"किस्त सेटिंग", "Group":"समूह", "Cash":"कैश", "Bank":"बैंक", "Date":"तारीख", "Select":"चुनें", "Edit":"संपादित करें",
  "A share cannot receive more than its configured monthly Kist for the selected month.":"चुने गए महीने में किसी शेयर के लिए निर्धारित मासिक किस्त से अधिक राशि दर्ज नहीं की जा सकती।",
  "Every Kist entry is linked to the exact share ID, so passbooks and analytics remain accurate.":"हर किस्त सही शेयर से जुड़ी रहती है, जिससे पासबुक और विश्लेषण सटीक रहते हैं।",
  "Expected {amount}":"अपेक्षित {amount}", "Paid {amount}":"जमा {amount}", "Share {number}":"शेयर {number}",
  "Global multi-tenant controller: groups and Group Admin accounts":"सभी समूहों और समूह एडमिन खातों का वैश्विक प्रबंधन",
  "Super Admin password itself is intentionally not reset from this UI. This reset is only for Group Admin accounts.":"सुपर एडमिन का पासवर्ड इस स्क्रीन से रीसेट नहीं किया जाता। यह रीसेट केवल समूह एडमिन खातों के लिए है।",
  "This amount becomes the expected monthly Kist for each active share. Historical transactions keep their original expected amount.":"यह राशि प्रत्येक सक्रिय शेयर की अपेक्षित मासिक किस्त होगी। पुराने लेन-देन अपनी मूल अपेक्षित राशि पर ही रहेंगे।"
});
Object.assign(en, { installApp:"Install App", more:"More", login:"Login", phone:"Phone", password:"PIN / Password", dashboard:"Dashboard", members:"Members", register:"Financial Register", ledger:"Member Ledger", analytics:"Analytics", passbook:"Personal Passbook", loans:"Group Loans", personalLoan:"Personal Loan", admin:"Admin & Audit", logout:"Logout", vault:"Total Vault Balance", cash:"Cash-in-Hand", bank:"Bank Balance", paid:"Paid", pending:"Pending", save:"Save", addMember:"Add Member", contribution:"Monthly Contribution", expense:"Expense", applyLoan:"Apply for Advance Loan", language:"Language", noData:"No data yet", tagline:"Aapki Bachat, Aapka Vikas", appName:"Bharat Bachat", "Primary navigation":"Primary navigation", "Close":"Close", "Latest Activity":"Latest Activity", "View Activity / गतिविधियां देखें":"View Activity", "Previous":"Previous", "Next":"Next", "All Years":"All Years", "All Shares":"All Shares", "Settings":"Settings", "Choose app language":"Choose app language", "Theme":"Theme", "Light or dark appearance":"Light or dark appearance", "Light":"Light", "Dark":"Dark", "Primary Color":"Primary Color", "Customize app accent":"Customize app accent", "Notifications":"Notifications", "Group Overall Summary":"Group Overall Summary", "Total Group Fund":"Total Group Fund", "My Net Value":"My Net Value", "Member Principal Savings":"Member Principal Savings", "Group Total Profit":"Group Total Profit", "My Principal Savings":"My Principal Savings", "My Profit / Earnings Share":"My Profit / Earnings Share", "My Savings":"My Savings", "My Activity":"My Activity", "Cash Inflow":"Cash Inflow", "Cash Outflow":"Cash Outflow", "Personal Profile":"Personal Profile", "Savings & Shares Ledger":"Savings & Shares Ledger", "Loan & EMI Status":"Loan & EMI Status", "Activity / History":"Activity / History", "Member Details":"Member Details", "Back to Members":"Back to Members", "Total Shares":"Total Shares", "Status":"Status", "No active loans":"No active loans", "Monthly Collection vs Expenses":"Monthly Collection vs Expenses", "My Savings Growth":"My Savings Growth", "Balance":"Balance", "Interest and Repayment Trend":"Interest and Repayment Trend", "X-axis: Months · Y-axis: Amount in ₹":"X-axis: Months · Y-axis: Amount in ₹" });


Object.assign(hi,{"Smart Savings & Group Finance":"स्मार्ट बचत एवं समूह वित्त","Install Bharat Bachat on this device":"इस डिवाइस पर भारत बचत इंस्टॉल करें","Install":"इंस्टॉल करें","System Record":"सिस्टम रिकॉर्ड","Total Contributions":"कुल योगदान","Contribution":"योगदान","contribution":"योगदान","expense":"खर्च","loan_request":"ऋण अनुरोध","activity":"गतिविधि","transaction":"लेन-देन","active":"सक्रिय","closed":"बंद","cancelled":"रद्द","Pending":"बाकी","Partial":"आंशिक","Collected":"संग्रह","Loan":"ऋण","Group Activity":"समूह गतिविधि","All shares":"सभी शेयर","Custom":"कस्टम","Credit/Debit":"जमा/निकासी","Running Balance":"चलता बैलेंस"});
Object.assign(en,{"Smart Savings & Group Finance":"Smart Savings & Group Finance","Install Bharat Bachat on this device":"Install Bharat Bachat on this device","Install":"Install","System Record":"System Record","Total Contributions":"Total Contributions","Contribution":"Contribution","contribution":"Contribution","expense":"Expense","loan_request":"Loan request","activity":"Activity","transaction":"Transaction","active":"Active","closed":"Closed","cancelled":"Cancelled","Partial":"Partial","Collected":"Collected","Loan":"Loan","Group Activity":"Group Activity","All shares":"All shares","Custom":"Custom","Credit/Debit":"Credit/Debit","Running Balance":"Running Balance"});
Object.assign(hi,{"Repaid":"चुकाया","Days remaining":"बाकी दिन","Principal left":"बाकी मूलधन","New":"नया","Month":"माह","Months":"महीने","Active Loan":"सक्रिय ऋण","Closed Loan":"बंद ऋण","Loan":"ऋण","System Record":"सिस्टम रिकॉर्ड","Apply for Advance Loan":"अग्रिम ऋण के लिए आवेदन","Interest / Penalty Inflow":"ब्याज / जुर्माना आवक","Payment date":"भुगतान तारीख"});
Object.assign(en,{"Repaid":"Repaid","Days remaining":"days remaining","Principal left":"principal left","New":"New","Month":"Month","Months":"months","Active Loan":"Active Loan","Closed Loan":"Closed Loan","Loan":"Loan","System Record":"System Record","Apply for Advance Loan":"Apply for Advance Loan","Interest / Penalty Inflow":"Interest / Penalty Inflow","Payment date":"Payment date"});

Object.assign(hi, {
  "All charts live only in Analytics":"सभी चार्ट केवल विश्लेषण स्क्रीन में उपलब्ध हैं",
  "Description":"विवरण",
  "Interest % / month":"ब्याज % / माह",
  "Member (optional)":"सदस्य (वैकल्पिक)",
  "Monthly Kist per Active Share":"प्रति सक्रिय शेयर मासिक किस्त",
  "New Expense Category":"नई खर्च श्रेणी",
  "One tenant record = one BC group. All group data carries this tenant_id.":"एक टेनेंट रिकॉर्ड = एक BC समूह। सभी समूह डेटा इसी tenant_id से जुड़ा है।",
  "Personal activity and savings growth":"व्यक्तिगत गतिविधि और बचत वृद्धि",
  "Post Loan Repayment":"ऋण वापसी दर्ज करें",
  "members":"सदस्य"
});
Object.assign(en, {
  "All charts live only in Analytics":"All charts live only in Analytics",
  "Description":"Description",
  "Interest % / month":"Interest % / month",
  "Member (optional)":"Member (optional)",
  "Monthly Kist per Active Share":"Monthly Kist per Active Share",
  "New Expense Category":"New Expense Category",
  "One tenant record = one BC group. All group data carries this tenant_id.":"One tenant record = one BC group. All group data carries this tenant_id.",
  "Personal activity and savings growth":"Personal activity and savings growth",
  "Post Loan Repayment":"Post Loan Repayment",
  "members":"members"
});

Object.assign(hi, {"Recent Activity":"हाल की गतिविधियाँ","Group and personal position with one unified activity feed":"समूह और व्यक्तिगत स्थिति एक ही गतिविधि सूची में","Personal":"व्यक्तिगत" ,"Group":"समूह","Show":"दिखाएँ","Hide":"छिपाएँ","Group Savings":"समूह बचत","Cash Inflow":"कैश आवक","Cash Outflow":"कैश जावक","More":"और विकल्प","Install App":"ऐप इंस्टॉल करें","View Full Ledger / History":"पूरा लेजर / इतिहास देखें","Add Transaction / Entry":"लेन-देन / प्रविष्टि जोड़ें","View Details":"विवरण देखें","View Activity":"गतिविधियां देखें","Personal Passbook":"व्यक्तिगत पासबुक","Share PDF":"पीडीएफ साझा करें","Credit":"जमा","Debit":"निकासी","Account":"खाता","Running Balance":"चलता बैलेंस","Month":"माह","Year":"वर्ष","Search by Member ID/Name":"सदस्य नाम/फोन से खोजें","Filter":"फ़िल्टर","All status":"सभी स्थिति","Group Activity Log":"समूह गतिविधि लॉग","Total Group Savings":"कुल समूह बचत","Aavak":"आवक","Javak":"जावक","Monthly Collection":"मासिक संग्रह","Expenses":"खर्च","Repayments":"ऋण वापसी","Interest + Penalty":"ब्याज + जुर्माना","Payments":"भुगतान","Audit Logs":"ऑडिट लॉग","Drag and drop":"खींचकर छोड़ें","Upload bill or receipt":"बिल या रसीद अपलोड करें"});
Object.assign(en, {"Recent Activity":"Recent Activity","Group and personal position with one unified activity feed":"Group and personal position with one unified activity feed","Personal":"Personal","Group":"Group","Show":"Show","Hide":"Hide","Group Savings":"Group Savings","Cash Inflow":"Cash Inflow","Cash Outflow":"Cash Outflow","More":"More","Install App":"Install App","View Full Ledger / History":"View Full Ledger / History","Add Transaction / Entry":"Add Transaction / Entry","View Details":"View Details","View Activity":"View Activity","Personal Passbook":"Personal Passbook","Share PDF":"Share PDF","Credit":"Credit","Debit":"Debit","Account":"Account","Running Balance":"Running Balance","Month":"Month","Year":"Year","Search by Member ID/Name":"Search by Member ID/Name","Filter":"Filter","All status":"All status","Group Activity Log":"Group Activity Log","Total Group Savings":"Total Group Savings","Aavak":"Inflow","Javak":"Outflow","Monthly Collection":"Monthly Collection","Expenses":"Expenses","Repayments":"Repayments","Interest + Penalty":"Interest + Penalty","Payments":"Payments","Audit Logs":"Audit Logs","Drag and drop":"Drag and drop","Upload bill or receipt":"Upload bill or receipt"});

Object.assign(hi,{"Home":"होम","Cash Book":"कैश बुक","Ledger":"लेजर","Passbook":"पासबुक","Loans":"ऋण","My Loan":"मेरा ऋण","Admin":"एडमिन","Profile Photo":"प्रोफ़ाइल फोटो","No personal financial records":"कोई व्यक्तिगत वित्तीय रिकॉर्ड नहीं है","Group Vault":"समूह वॉल्ट","Group Total":"समूह कुल","My Share":"मेरा हिस्सा","Closing Balance":"समापन बैलेंस","Opening + Current":"प्रारंभिक + वर्तमान","Quick View":"त्वरित दृश्य","Search transactions":"लेन-देन खोजें","entries":"प्रविष्टियाँ","Reference":"संदर्भ","No note":"कोई नोट नहीं","Member actions":"सदस्य कार्य","Active shares":"सक्रिय शेयर","View Loan & Profit Summary":"ऋण और लाभ सारांश देखें"});
Object.assign(en,{"Home":"Home","Cash Book":"Cash Book","Ledger":"Ledger","Passbook":"Passbook","Loans":"Loans","My Loan":"My Loan","Admin":"Admin","Profile Photo":"Profile Photo","No personal financial records":"No personal financial records","Group Vault":"Group Vault","Group Total":"Group Total","My Share":"My Share","Closing Balance":"Closing Balance","Opening + Current":"Opening + Current","Quick View":"Quick View","Search transactions":"Search transactions","entries":"entries","Reference":"Reference","No note":"No note","Member actions":"Member actions","Active shares":"Active shares","View Loan & Profit Summary":"View Loan & Profit Summary"});

export default i18n;
Object.assign(hi, {"Group totals, loan/profit, expenses and one recent activity feed":"समूह कुल, ऋण/लाभ, खर्च और एक हाल की गतिविधि सूची","Active Loans":"सक्रिय ऋण","Interest Collected":"वसूल ब्याज","Loan Repayments":"ऋण वापसी","My Inflow":"मेरी आवक","My Outflow":"मेरी जावक","My Balance":"मेरा बैलेंस","My Interest / Profit":"मेरा ब्याज / लाभ","My Loan Outstanding":"मेरा बकाया ऋण","My Transactions":"मेरे लेन-देन","Current Year":"वर्तमान वर्ष","View Transactions":"लेन-देन देखें","Hide Transactions":"लेन-देन छिपाएँ","No group loans yet":"अभी कोई समूह ऋण नहीं है","Total Loans":"कुल ऋण","Outstanding":"बकाया","No data yet":"अभी डेटा नहीं है"});
Object.assign(en, {"Group totals, loan/profit, expenses and one recent activity feed":"Group totals, loan/profit, expenses and one recent activity feed","Active Loans":"Active Loans","Interest Collected":"Interest Collected","Loan Repayments":"Loan Repayments","My Inflow":"My Inflow","My Outflow":"My Outflow","My Balance":"My Balance","My Interest / Profit":"My Interest / Profit","My Loan Outstanding":"My Loan Outstanding","My Transactions":"My Transactions","Current Year":"Current Year","View Transactions":"View Transactions","Hide Transactions":"Hide Transactions","No group loans yet":"No group loans yet","Total Loans":"Total Loans","Outstanding":"Outstanding","No data yet":"No data yet"});

Object.assign(en,{"View Detailed Breakdown":"View Detailed Breakdown","Transactions Count":"Transactions Count","Group Members":"Group Members","Group Shares":"Group Shares","Total":"Total"});
Object.assign(hi,{"View Detailed Breakdown":"विस्तृत विवरण देखें","Transactions Count":"लेन-देन की संख्या","Group Members":"समूह सदस्य","Group Shares":"समूह शेयर","Total":"कुल"});
Object.assign(en,{"+ Add new expense name":"+ Add new expense name","Choose existing":"Choose existing","My Profit":"My Profit","Profit includes group interest, penalties and other non-contribution income, less your share of expenses.":"Profit includes group interest, penalties and other non-contribution income, less your share of expenses."});
Object.assign(hi,{"+ Add new expense name":"+ नया खर्च नाम जोड़ें","Choose existing":"मौजूदा चुनें","My Profit":"मेरा लाभ","Profit includes group interest, penalties and other non-contribution income, less your share of expenses.":"लाभ में समूह का ब्याज, पेनल्टी और अन्य योगदान के अलावा आय शामिल है, जिसमें आपके हिस्से का खर्च घटाया जाता है।"});

Object.assign(en,{"My Interest":"My Interest","Group Expenses":"Group Expenses","My Interest / Profit":"My Interest"});
Object.assign(hi,{"My Interest":"मेरा ब्याज","Group Expenses":"समूह का खर्च","My Interest / Profit":"मेरा ब्याज"});

Object.assign(en, {"Clear":"Clear", "Group Profit":"Group Profit"});
Object.assign(hi, {"Clear":"साफ़ करें", "Group Profit":"समूह लाभ"});

// Coverage for UI strings introduced outside the original dictionary.
Object.assign(hi, {
  "Bharat Bachat banking visual system":"भारत बचत बैंकिंग दृश्य प्रणाली", "Bharat Bachat":"भारत बचत", "Interest collected this month":"इस माह का वसूल ब्याज", "Credit Eligibility":"ऋण पात्रता", "Month":"महीना",
  "Group Accounting":"समूह लेखा", "Bank Inflow":"बैंक आवक", "Bank Outflow":"बैंक जावक", "Group Operations":"समूह संचालन", "Members & Shares":"सदस्य और शेयर", "Total Members":"कुल सदस्य", "Active Shares":"सक्रिय शेयर", "Inactive Shares":"निष्क्रिय शेयर", "My Accounting":"मेरा लेखा", "My Loans & Expenses":"मेरे ऋण और खर्च", "My Share Expenses":"मेरे हिस्से का खर्च", "My Loan Interest Paid":"मेरे ऋण का चुकाया ब्याज",
  "Aapki Bachat,":"आपकी बचत,", "Aapka Vikas":"आपका विकास", "Sign in to your account":"अपने खाते में लॉगिन करें", "Use your registered mobile number and PIN to continue.":"जारी रखने के लिए अपना पंजीकृत मोबाइल नंबर और पिन दर्ज करें।", "phone":"फोन", "password":"पासवर्ड", "login":"लॉगिन", "Your data is safe with us":"आपका डेटा हमारे साथ सुरक्षित है", "Dashboard view":"डैशबोर्ड दृश्य", "Change Group Logo":"समूह का लोगो बदलें", "Tap logo to change":"लोगो बदलने के लिए टैप करें", "Deactivate Member":"सदस्य निष्क्रिय करें", "Are you sure you want to deactivate this member?":"क्या आप इस सदस्य को निष्क्रिय करना चाहते हैं?", "Cancel":"रद्द करें", "Member sections":"सदस्य अनुभाग", "Transaction":"लेन-देन", "Loss":"हानि", "My Profit Share":"मेरा लाभ हिस्सा", "My Expenses":"मेरे खर्च", "My Profit Growth":"मेरी लाभ वृद्धि", "Monthly income share minus your share of group expenses":"मासिक आय में आपके हिस्से का भाग, जिसमें समूह खर्च का आपका हिस्सा घटाया गया है", "Profit":"लाभ", "Compare group and personal financial growth":"समूह और व्यक्तिगत वित्तीय वृद्धि की तुलना करें", "PDF attachment sharing needs the secure HTTPS app. Open the deployed Bharat Bachat site on Android Chrome and the system share sheet will offer installed apps such as WhatsApp and Telegram.":"पीडीएफ साझा करने के लिए सुरक्षित HTTPS ऐप आवश्यक है। Android Chrome में तैनात Bharat Bachat साइट खोलें; सिस्टम शेयर विकल्प में WhatsApp और Telegram जैसे इंस्टॉल किए गए ऐप मिलेंगे।", "Transaction history with share filter and A4 PDF sharing":"शेयर फ़िल्टर और A4 पीडीएफ साझा करने के साथ बैंक-स्टाइल लेन-देन इतिहास", "Download PDF":"पीडीएफ डाउनलोड करें", "Bank / Cash":"बैंक / कैश", "Transaction Details":"लेन-देन विवरण", "EMI / Repayment Amount":"ईएमआई / वापसी राशि", "Enter the total EMI once. The app automatically splits interest and principal and records each part in the transaction.":"कुल ईएमआई एक बार दर्ज करें। ऐप ब्याज और मूलधन को अपने-आप अलग करके लेन-देन में दर्ज करता है।", "Bulk Monthly Kist":"सभी मासिक किस्त", "Expected members":"अपेक्षित सदस्य", "Ready members":"तैयार सदस्य", "This collection":"यह संग्रह", "Search member":"सदस्य खोजें", "Name / phone / ID":"नाम / फोन / आईडी", "Loading members and shares…":"सदस्य और शेयर लोड हो रहे हैं…", "shares":"शेयर", "Pay":"भुगतान", "No members found":"कोई सदस्य नहीं मिला", "Save All Kist":"सभी किस्त सहेजें", "Download Receipt":"रसीद डाउनलोड करें", "Monthly Kist Receipt":"मासिक किस्त रसीद", "Share Receipt":"रसीद साझा करें", "Every Kist entry is linked to the exact share ID.":"हर किस्त प्रविष्टि सही शेयर आईडी से जुड़ी है।", "A share cannot receive more than its configured monthly Kist.":"किसी शेयर में निर्धारित मासिक किस्त से अधिक राशि दर्ज नहीं की जा सकती।", "Loan History":"ऋण इतिहास", "Manage group lifecycle, logo and Kist settings":"समूह स्थिति, लोगो और किस्त सेटिंग प्रबंधित करें", "Credential and account lifecycle controls":"क्रेडेंशियल और खाता नियंत्रण", "Group Admin actions":"समूह एडमिन के कार्य", "Group actions":"समूह के कार्य", "Reset PIN / Password":"पिन / पासवर्ड रीसेट करें", "Open Group Dashboard":"समूह डैशबोर्ड खोलें", "Are you sure you want to deactivate this account?":"क्या आप इस खाते को निष्क्रिय करना चाहते हैं?", "Are you sure you want to activate this account?":"क्या आप इस खाते को सक्रिय करना चाहते हैं?", "Initial Shares":"प्रारंभिक शेयर", "This reset is only for Group Admin accounts.":"यह रीसेट केवल समूह एडमिन खातों के लिए है।", "language":"भाषा", "Done":"हो गया", "installApp":"ऐप इंस्टॉल करें", "logout":"लॉगआउट", "more":"और विकल्प", "Choose your app-wide 2026 theme":"पूरे ऐप की 2026 थीम चुनें", "Sage Calm":"सॉफ्ट सेज", "Ocean Blue":"ओशन ब्लू", "Royal Violet":"रॉयल वायलेट", "Warm Sand":"वार्म सैंड",
  "Account activity":"खाते की गतिविधि", "Group activity":"समूह गतिविधि", "New group activity recorded.":"नई समूह गतिविधि दर्ज हुई है।", "New loan request":"नया ऋण अनुरोध", "A member has requested":"एक सदस्य ने अनुरोध किया है", "Group expense recorded":"समूह खर्च दर्ज हुआ है।", "Recorded":"दर्ज", "Approved":"स्वीकृत", "Rejected":"अस्वीकृत", "Requested":"अनुरोधित", "Pending":"बाकी", "Active":"सक्रिय", "Inactive":"निष्क्रिय", "Paid":"जमा", "Partial":"आंशिक",
  "contribution":"योगदान", "loan_repayment":"ऋण वापसी", "loan_disbursement":"ऋण वितरण", "interest":"ब्याज", "penalty":"जुर्माना", "expense_allocation":"खर्च आवंटन", "expense":"खर्च", "monthly_kist":"मासिक किस्त", "kist":"किस्त", "loan_request":"ऋण अनुरोध", "created":"बनाया गया", "updated":"अपडेट किया गया", "deactivated":"निष्क्रिय किया गया", "activated":"सक्रिय किया गया",
});
Object.assign(en, {
  "Group Accounting":"Group Accounting", "Bank Inflow":"Bank Inflow", "Bank Outflow":"Bank Outflow", "Group Operations":"Group Operations", "Members & Shares":"Members & Shares", "Total Members":"Total Members", "Active Shares":"Active Shares", "Inactive Shares":"Inactive Shares", "My Accounting":"My Accounting", "My Loans & Expenses":"My Loans & Expenses", "My Share Expenses":"My Share Expenses", "My Loan Interest Paid":"My Loan Interest Paid", "Aapki Bachat,":"Aapki Bachat,", "Aapka Vikas":"Aapka Vikas", "Sign in to your account":"Sign in to your account", "Use your registered mobile number and PIN to continue.":"Use your registered mobile number and PIN to continue.", "phone":"phone", "password":"password", "login":"login", "Your data is safe with us":"Your data is safe with us", "Dashboard view":"Dashboard view", "Change Group Logo":"Change Group Logo", "Tap logo to change":"Tap logo to change", "Deactivate Member":"Deactivate Member", "Are you sure you want to deactivate this member?":"Are you sure you want to deactivate this member?", "Cancel":"Cancel", "Member sections":"Member sections", "Transaction":"Transaction", "Loss":"Loss", "My Profit Share":"My Profit Share", "My Expenses":"My Expenses", "My Profit Growth":"My Profit Growth", "Monthly income share minus your share of group expenses":"Monthly income share minus your share of group expenses", "Profit":"Profit", "Compare group and personal financial growth":"Compare group and personal financial growth", "PDF attachment sharing needs the secure HTTPS app. Open the deployed Bharat Bachat site on Android Chrome and the system share sheet will offer installed apps such as WhatsApp and Telegram.":"PDF attachment sharing needs the secure HTTPS app. Open the deployed Bharat Bachat site on Android Chrome and the system share sheet will offer installed apps such as WhatsApp and Telegram.", "Transaction history with share filter and A4 PDF sharing":"Transaction history with share filter and A4 PDF sharing", "Download PDF":"Download PDF", "Bank / Cash":"Bank / Cash", "Transaction Details":"Transaction Details", "EMI / Repayment Amount":"EMI / Repayment Amount", "Enter the total EMI once. The app automatically splits interest and principal and records each part in the transaction.":"Enter the total EMI once. The app automatically splits interest and principal and records each part in the transaction.", "Bulk Monthly Kist":"Bulk Monthly Kist", "Expected members":"Expected members", "Ready members":"Ready members", "This collection":"This collection", "Search member":"Search member", "Name / phone / ID":"Name / phone / ID", "Loading members and shares…":"Loading members and shares…", "shares":"shares", "Pay":"Pay", "No members found":"No members found", "Save All Kist":"Save All Kist", "Download Receipt":"Download Receipt", "Monthly Kist Receipt":"Monthly Kist Receipt", "Share Receipt":"Share Receipt", "Every Kist entry is linked to the exact share ID.":"Every Kist entry is linked to the exact share ID.", "A share cannot receive more than its configured monthly Kist.":"A share cannot receive more than its configured monthly Kist.", "Loan History":"Loan History", "Manage group lifecycle, logo and Kist settings":"Manage group lifecycle, logo and Kist settings", "Credential and account lifecycle controls":"Credential and account lifecycle controls", "Group Admin actions":"Group Admin actions", "Group actions":"Group actions", "Reset PIN / Password":"Reset PIN / Password", "Open Group Dashboard":"Open Group Dashboard", "Are you sure you want to deactivate this account?":"Are you sure you want to deactivate this account?", "Are you sure you want to activate this account?":"Are you sure you want to activate this account?", "Initial Shares":"Initial Shares", "This reset is only for Group Admin accounts.":"This reset is only for Group Admin accounts.", "language":"language", "Done":"Done", "installApp":"Install Bharat Bachat", "logout":"logout", "more":"More", "Choose your app-wide 2026 theme":"Choose your app-wide 2026 theme", "Sage Calm":"Sage Calm", "Ocean Blue":"Ocean Blue", "Royal Violet":"Royal Violet", "Warm Sand":"Warm Sand", "Account activity":"Account activity", "Group activity":"Group activity", "New group activity recorded.":"New group activity recorded.", "New loan request":"New loan request", "A member has requested":"A member has requested", "Group expense recorded":"Group expense recorded", "Recorded":"Recorded", "Approved":"Approved", "Rejected":"Rejected", "Requested":"Requested", "Pending":"Pending", "Active":"Active", "Inactive":"Inactive", "Paid":"Paid", "Partial":"Partial", "contribution":"contribution", "loan_repayment":"loan_repayment", "loan_disbursement":"loan_disbursement", "interest":"interest", "penalty":"penalty", "expense_allocation":"expense_allocation", "expense":"expense", "monthly_kist":"monthly_kist", "kist":"kist", "loan_request":"loan_request", "created":"created", "updated":"updated", "deactivated":"deactivated", "activated":"activated"
});


Object.assign(hi, {
  "Universal Financial Ledger":"सार्वभौमिक वित्तीय लेजर", "Every register card opens this same audited ledger with a focused filter.":"हर रजिस्टर कार्ड उसी ऑडिटेड लेजर को चुने हुए फ़िल्टर के साथ खोलता है।",
  "Opening Balance":"शुरुआती बैलेंस", "Total Credits / Inflows":"कुल जमा / आवक", "Total Debits / Outflows":"कुल निकासी / जावक", "Account Reconciliation":"बैंक मिलान", "Opening Balance + Total Credits − Total Debits = Closing Balance":"शुरुआती बैलेंस + कुल जमा − कुल निकासी = अंतिम बैलेंस", "Member Name":"सदस्य नाम", "No financial records yet":"अभी कोई वित्तीय रिकॉर्ड नहीं है",
  "Admin Configuration":"एडमिन कॉन्फ़िगरेशन", "Payment, penalty, loan and reserve controls":"भुगतान, जुर्माना, ऋण और रिज़र्व नियंत्रण", "Live Settings":"लाइव सेटिंग्स", "BC Kist Settings":"BC किस्त सेटिंग्स", "Monthly Kist per Share":"प्रति शेयर मासिक किस्त", "BC Due Date (day)":"BC भुगतान अंतिम तारीख (दिन)", "BC Penalty per Overdue Day (₹)":"हर देरी वाले दिन का BC जुर्माना (₹)", "Loan Settings":"ऋण सेटिंग्स", "Monthly Loan Interest Rate (%)":"मासिक ऋण ब्याज दर (%)", "Loan Penalty per Overdue Day (₹)":"हर देरी वाले दिन का ऋण जुर्माना (₹)", "Loan Repayment Due Date (day)":"ऋण भुगतान अंतिम तारीख (दिन)", "Required Admin Approvals":"आवश्यक एडमिन अनुमोदन", "Max Loan Multiplier × Share Value":"अधिकतम ऋण गुणक × शेयर मूल्य", "Minimum Active Balance Reserve (₹)":"न्यूनतम सक्रिय बैलेंस रिज़र्व (₹)", "Minimum Loan Amount (₹)":"न्यूनतम ऋण राशि (₹)", "Save Configuration":"कॉन्फ़िगरेशन सहेजें", "Settings":"सेटिंग्स",
  "Other Interest & Other Penalty":"अन्य ब्याज और अन्य जुर्माना", "Other Interest":"अन्य ब्याज", "Other Penalty":"अन्य जुर्माना", "Note / Reason":"नोट / कारण", "Save Other Entry":"अन्य प्रविष्टि सहेजें", "Loan Repayment Engine":"ऋण वापसी इंजन", "Active Loan Member":"सक्रिय ऋण सदस्य", "Select active loan":"सक्रिय ऋण चुनें", "Repayment Amount":"वापसी राशि", "Save Loan Repayment":"ऋण वापसी सहेजें", "The engine automatically calculates current-month interest, overdue penalty and then credits the remaining amount to principal. Principal is asset recovery, not profit.":"सिस्टम चालू महीने का ब्याज और देरी का जुर्माना अपने-आप निकालता है और बाकी राशि मूलधन में जमा करता है। मूलधन की वापसी संपत्ति की रिकवरी है, लाभ नहीं।",
  "Credit Eligibility":"क्रेडिट पात्रता", "Interest Rate":"ब्याज दर", "Total Interest":"कुल ब्याज", "Total Amount Due":"कुल देय राशि", "Estimated EMI":"अनुमानित EMI", "Tenure (months)":"अवधि (महीने)", "Amount is outside current eligibility or reserve limit.":"राशि वर्तमान पात्रता या रिज़र्व सीमा से बाहर है।", "Amount is outside eligibility or reserve limit.":"राशि पात्रता या रिज़र्व सीमा से बाहर है।", "Approvals":"अनुमोदन", "Record Approval":"अनुमोदन दर्ज करें", "principal left":"मूलधन बाकी", "Principal Remaining":"बाकी मूलधन", "Interest Paid":"चुकाया ब्याज", "Principal repayment":"मूलधन वापसी", "Interest repayment":"ब्याज वापसी", "Control & Audits":"नियंत्रण और ऑडिट",
  "Insufficient Group Funds":"समूह में पर्याप्त धनराशि नहीं है", "Loan request rejected":"ऋण अनुरोध अस्वीकार", "Minimum loan amount is":"न्यूनतम ऋण राशि है", "Loan exceeds member credit limit":"ऋण सदस्य की क्रेडिट सीमा से अधिक है", "Loan exceeds member credit eligibility":"ऋण सदस्य की क्रेडिट पात्रता से अधिक है",
});
Object.assign(en, {
  "Universal Financial Ledger":"Universal Financial Ledger", "Every register card opens this same audited ledger with a focused filter.":"Every register card opens this same audited ledger with a focused filter.", "Opening Balance":"Opening Balance", "Total Credits / Inflows":"Total Credits / Inflows", "Total Debits / Outflows":"Total Debits / Outflows", "Account Reconciliation":"Account Reconciliation", "Opening Balance + Total Credits − Total Debits = Closing Balance":"Opening Balance + Total Credits − Total Debits = Closing Balance", "Member Name":"Member Name", "No financial records yet":"No financial records yet", "Admin Configuration":"Admin Configuration", "Loan & Kist Settings":"Loan & Kist Settings", "Payment, penalty, loan and reserve controls":"Payment, penalty, loan and reserve controls", "Live Settings":"Live Settings", "BC Kist Settings":"BC Kist Settings", "Monthly Kist per Share":"Monthly Kist per Share", "BC Due Date (day)":"BC Due Date (day)", "BC Penalty per Overdue Day (₹)":"BC Penalty per Overdue Day (₹)", "Loan Settings":"Loan Settings", "Monthly Loan Interest Rate (%)":"Monthly Loan Interest Rate (%)", "Loan Penalty per Overdue Day (₹)":"Loan Penalty per Overdue Day (₹)", "Loan Repayment Due Date (day)":"Loan Repayment Due Date (day)", "Required Admin Approvals":"Required Admin Approvals", "Max Loan Multiplier × Share Value":"Max Loan Multiplier × Share Value", "Minimum Active Balance Reserve (₹)":"Minimum Active Balance Reserve (₹)", "Minimum Loan Amount (₹)":"Minimum Loan Amount (₹)", "Save Configuration":"Save Configuration", "Settings":"Settings", "Other Interest & Other Penalty":"Other Interest & Other Penalty", "Other Interest":"Other Interest", "Other Penalty":"Other Penalty", "Note / Reason":"Note / Reason", "Save Other Entry":"Save Other Entry", "Loan Repayment Engine":"Loan Repayment Engine", "Active Loan Member":"Active Loan Member", "Select active loan":"Select active loan", "Repayment Amount":"Repayment Amount", "Save Loan Repayment":"Save Loan Repayment", "The engine automatically calculates current-month interest, overdue penalty and then credits the remaining amount to principal. Principal is asset recovery, not profit.":"The engine automatically calculates current-month interest, overdue penalty and then credits the remaining amount to principal. Principal is asset recovery, not profit.", "Credit Eligibility":"Credit Eligibility", "Interest Rate":"Interest Rate", "Total Interest":"Total Interest", "Total Amount Due":"Total Amount Due", "Estimated EMI":"Estimated EMI", "Tenure (months)":"Tenure (months)", "Amount is outside current eligibility or reserve limit.":"Amount is outside current eligibility or reserve limit.", "Amount is outside eligibility or reserve limit.":"Amount is outside eligibility or reserve limit.", "Approvals":"Approvals", "Record Approval":"Record Approval", "principal left":"principal left", "Principal Remaining":"Principal Remaining", "Interest Paid":"Interest Paid", "Principal repayment":"Principal repayment", "Interest repayment":"Interest repayment", "Control & Audits":"Control & Audits", "Insufficient Group Funds":"Insufficient Group Funds", "Loan request rejected":"Loan request rejected", "Minimum loan amount is":"Minimum loan amount is", "Loan exceeds member credit limit":"Loan exceeds member credit limit", "Loan exceeds member credit eligibility":"Loan exceeds member credit eligibility"
});


Object.assign(hi,{"Entry Type":"प्रविष्टि प्रकार","View Universal Ledger":"सार्वभौमिक लेजर देखें","Reconciliation Snapshot":"मिलान सारांश","Open Reconciliation":"मिलान खोलें","Restricted system audit trail for Super Admin only":"केवल सुपर एडमिन के लिए प्रतिबंधित सिस्टम ऑडिट ट्रेल","Select a group to view restricted audit records.":"प्रतिबंधित ऑडिट रिकॉर्ड देखने के लिए समूह चुनें।","Opening Balance + Credits − Debits = Closing Balance":"खाता मिलान: शुरुआती बैलेंस + जमा − निकासी = अंतिम बैलेंस","Active balance reserve":"सक्रिय बैलेंस रिज़र्व","Loan":"ऋण","Admin Control":"एडमिन नियंत्रण","Post Kist, manage payments, loans, expenses and group settings":"किस्त, भुगतान, ऋण, खर्च और समूह सेटिंग प्रबंधित करें"});
Object.assign(en,{"Entry Type":"Entry Type","View Universal Ledger":"View Universal Ledger","Reconciliation Snapshot":"Reconciliation Snapshot","Open Reconciliation":"Open Reconciliation","Restricted system audit trail for Super Admin only":"Restricted system audit trail for Super Admin only","Select a group to view restricted audit records.":"Select a group to view restricted audit records.","Opening Balance + Credits − Debits = Closing Balance":"Opening Balance + Credits − Debits = Closing Balance","Active balance reserve":"Active balance reserve","Loan":"Loan","Admin Control":"Admin Control","Post Kist, manage payments, loans, expenses and group settings":"Post Kist, manage payments, loans, expenses and group settings"});


Object.assign(hi, {
  "A simple guide to how Bharat Bachat calculates each account value.":"भारत बचत में प्रत्येक खाते की राशि कैसे निकाली जाती है, इसकी सरल जानकारी।",
  "A single audited ledger with card-specific inflow and outflow drill-downs.":"कार्ड के अनुसार आवक और जावक देखने वाला एकीकृत ऑडिट लेजर।",
  "Accounting Formulas":"लेखा गणना सूत्र",
  "Allocated group expenses":"समूह खर्च का आवंटित हिस्सा",
  "Allocated group profit":"समूह लाभ का आवंटित हिस्सा",
  "Application No":"आवेदन क्रमांक",
  "Application submitted successfully":"आवेदन सफलतापूर्वक जमा हुआ",
  "Approval is only available after reviewing document status. Missing files should be requested before approval.":"दस्तावेज़ों की स्थिति जाँचने के बाद ही मंज़ूरी दें। कोई दस्तावेज़ बाकी हो तो पहले मँगाएँ।",
  "Approve & Disburse":"मंज़ूरी दें और ऋण जारी करें",
  "BC Kist Penalty":"बीसी किस्त जुर्माना",
  "BC Regular Kist":"नियमित बीसी किस्त",
  "Back":"वापस",
  "Back to Payments":"भुगतान पर वापस जाएँ",
  "Bank Book":"बैंक बही",
  "Close Review":"जाँच बंद करें",
  "Collect selected member/share amounts in one flow":"चुने हुए सदस्यों/शेयरों की राशि एक साथ वसूलें",
  "Continue":"आगे बढ़ें",
  "Credits":"जमा राशि",
  "Debits":"निकासी राशि",
  "Describe missing documents or corrections for the member":"सदस्य के लिए बाकी दस्तावेज़ या सुधार लिखें",
  "Document verification":"दस्तावेज़ जाँच",
  "Documents":"दस्तावेज़",
  "Enter amount":"राशि दर्ज करें",
  "Estimated monthly EMI":"अनुमानित मासिक किस्त",
  "Fill All Remaining":"बाकी सभी राशि भरें",
  "Group financial drill-down is available to administrators only":"समूह के वित्तीय विवरण केवल देखने हेतु उपलब्ध हैं",
  "Income Proof":"आय प्रमाण",
  "Interest rate":"ब्याज दर",
  "Load Members":"सदस्य लोड करें",
  "Load next 10 members":"अगले 10 सदस्य लोड करें",
  "Loading more members…":"और सदस्य लोड हो रहे हैं…",
  "Loading more…":"और रिकॉर्ड लोड हो रहे हैं…",
  "Loan Details":"ऋण विवरण",
  "Loan EMI Penalty":"ऋण किस्त जुर्माना",
  "Loan Repayment":"ऋण वापसी",
  "Missing":"बाकी",
  "My Loans & Applications":"मेरे ऋण और आवेदन",
  "Not provided":"नहीं दिया गया",
  "Not uploaded":"अपलोड नहीं किया गया",
  "Open additional income entry":"अन्य आय की प्रविष्टि खोलें",
  "Open expense entry form directly":"खर्च दर्ज करने का फ़ॉर्म खोलें",
  "Open matching entries":"संबंधित प्रविष्टियाँ खोलें",
  "Open member list":"सदस्य सूची खोलें",
  "Open repayment engine":"ऋण वापसी दर्ज करें",
  "Optional for now":"अभी वैकल्पिक",
  "Other Interest / Penalty":"अन्य ब्याज / जुर्माना",
  "Penalty Category":"जुर्माने की श्रेणी",
  "Remaining":"बाकी राशि",
  "Request additional documents / changes":"अतिरिक्त दस्तावेज़ / सुधार माँगें",
  "Requested amount":"माँगी गई राशि",
  "Review & Submit":"जाँचें और जमा करें",
  "Review Application":"आवेदन जाँचें",
  "Review Loan Application":"ऋण आवेदन की जाँच",
  "Review your application":"अपने आवेदन की जाँच करें",
  "Save All Kist / Bulk Kist":"सभी किस्तें एक साथ जमा करें",
  "Scroll for more":"और देखने के लिए नीचे जाएँ",
  "Single Member Kist":"एक सदस्य की किस्त",
  "Submit Application":"आवेदन जमा करें",
  "Tenure":"ऋण अवधि",
  "Total BC Kist":"कुल बीसी किस्त",
  "Total BC Kist + Total Interests + Total Penalties; expenses shown separately":"कुल बीसी किस्त + कुल ब्याज + कुल जुर्माना; खर्च अलग दिखाए जाते हैं",
  "Total Inflows":"कुल आवक",
  "Total Outflows":"कुल जावक",
  "Total Profit = All Interest + All Penalties. Expenses are reported separately and do not reduce profit.":"कुल लाभ = सभी ब्याज + सभी जुर्माने। खर्च अलग दिखते हैं और लाभ में से नहीं घटाए जाते।",
  "Total expenses":"कुल खर्च",
  "Total interest and penalties":"कुल ब्याज और जुर्माना",
  "Universal ledger with clickable financial drill-downs":"वित्तीय विवरण खोलने की सुविधा वाला एकीकृत लेजर",
  "Uploading…":"अपलोड हो रहा है…",
  "applications":"आवेदन",
  "loans":"ऋण",
  "members fully paid":"सदस्यों का पूरा भुगतान",
  "month":"महीना",
  "months":"महीने",
  "selected":"चुना गया",
  "transactions":"लेन-देन",
  "Choose app language":"ऐप की भाषा चुनें",
  "Formulas":"गणना सूत्र",
  "Loading more":"और रिकॉर्ड लोड हो रहे हैं",
  "Apply for Loan":"ऋण के लिए आवेदन",
  "My Passbook":"मेरी पासबुक",
  "Sanchalak Directory":"संचालक संपर्क सूची",
  "Call Admin":"एडमिन को कॉल करें",
  "WhatsApp Admin":"एडमिन को WhatsApp करें",
  "No support contacts are available yet.":"अभी संचालक संपर्क उपलब्ध नहीं हैं।",
  "Group financial dashboard is read-only for members.":"सदस्यों के लिए समूह का वित्तीय डैशबोर्ड केवल देखने हेतु है।",
  "Total Interest Collected":"कुल वसूल ब्याज",
  "Post Installment":"किस्त जमा करें",
  "Total Interest":"कुल ब्याज",
  "Recovered":"वसूल",
  "Repay Loan":"ऋण की किस्त जमा करें",
});
export const appLocale=()=>i18n.language==='hi'?'hi-IN':'en-IN';
export const trDynamic=(value:string)=>{
  const text=String(value??'');
  if(i18n.language!=='hi') return text;
  const exact=hi[text];
  if(exact) return exact;
  const amount=text.match(/^(.+?)\s+(₹[\d,]+(?:\.\d{1,2})?)\.$/);
  if(amount) return `${tr(amount[1])} ${amount[2]}.`;
  return hi[text] ?? hiFallback(text);
};

Object.assign(hi, {
  "Member Documents":"सदस्य दस्तावेज़", "Aadhaar Card":"आधार कार्ड", "PAN Card":"पैन कार्ड",
  "Aadhaar Card Image":"आधार कार्ड की तस्वीर", "PAN Card Image":"पैन कार्ड की तस्वीर",
  "Required":"अनिवार्य", "Optional":"वैकल्पिक", "Uploaded":"अपलोड किया गया", "Required missing":"अपलोड अनिवार्य",
  "View Documents":"दस्तावेज़ देखें", "View Aadhaar":"आधार देखें", "View PAN":"पैन देखें",
  "Upload Documents":"दस्तावेज़ अपलोड करें", "Upload / Replace Aadhaar":"आधार अपलोड / बदलें",
  "Upload / Replace PAN (optional)":"पैन अपलोड / बदलें (वैकल्पिक)",
  "Aadhaar card is mandatory. PAN card is optional. Images are securely stored in Cloudinary.":"आधार कार्ड अनिवार्य है। पैन कार्ड वैकल्पिक है। तस्वीरें Cloudinary पर सुरक्षित रखी जाती हैं।",
  "Select either or both documents to replace or upload. Aadhaar is required during new member creation.":"अपलोड या बदलने के लिए एक या दोनों दस्तावेज़ चुनें। नया सदस्य जोड़ते समय आधार अनिवार्य है।",
  "Create Member & Upload Documents":"सदस्य बनाएं और दस्तावेज़ अपलोड करें", "Interest Due":"बाकी ब्याज","Total Interest Remaining":"कुल शेष ब्याज", "Active Loan":"सक्रिय ऋण", "Closed Loan":"बंद ऋण"
});
Object.assign(en, {
  "Member Documents":"Member Documents", "Aadhaar Card":"Aadhaar Card", "PAN Card":"PAN Card",
  "Aadhaar Card Image":"Aadhaar Card Image", "PAN Card Image":"PAN Card Image",
  "Required":"Required", "Optional":"Optional", "Uploaded":"Uploaded", "Required missing":"Required missing",
  "View Documents":"View Documents", "View Aadhaar":"View Aadhaar", "View PAN":"View PAN",
  "Upload Documents":"Upload Documents", "Upload / Replace Aadhaar":"Upload / Replace Aadhaar",
  "Upload / Replace PAN (optional)":"Upload / Replace PAN (optional)",
  "Aadhaar card is mandatory. PAN card is optional. Images are securely stored in Cloudinary.":"Aadhaar card is mandatory. PAN card is optional. Images are securely stored in Cloudinary.",
  "Select either or both documents to replace or upload. Aadhaar is required during new member creation.":"Select either or both documents to replace or upload. Aadhaar is required during new member creation.",
  "Create Member & Upload Documents":"Create Member & Upload Documents", "Interest Due":"Interest Due","Total Interest Remaining":"Total Interest Remaining", "Active Loan":"Active Loan", "Closed Loan":"Closed Loan"
});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Admin is also a member; initial shares power My Share, directory and passbook workflows.":"एडमिन भी एक सदस्य है; प्रारंभिक शेयर मेरे हिस्से, सदस्य सूची और पासबुक सुविधाओं के लिए उपयोग होते हैं।"});
Object.assign(en,{"Admin is also a member; initial shares power My Share, directory and passbook workflows.":"Admin is also a member; initial shares power My Share, directory and passbook workflows."});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Something went wrong. Please reload the app.":"कुछ गलत हो गया। कृपया ऐप फिर से लोड करें।","Reload":"फिर से लोड करें"});
Object.assign(en,{"Something went wrong. Please reload the app.":"Something went wrong. Please reload the app.","Reload":"Reload"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{
  "Total BC Fund":"कुल बीसी निधि","Regular BC Kist + Total Interest + Total Penalties":"नियमित बीसी किस्त + कुल ब्याज + कुल जुर्माना",
  "Active Account Balance":"सक्रिय खाता शेष","Cash Deposit":"नकद जमा","Bank Deposit":"बैंक जमा","Expenses":"खर्च","Group Profit":"समूह लाभ",
  "Cash + Bank currently available":"वर्तमान में उपलब्ध नकद + बैंक राशि","Cash currently held":"वर्तमान में रखी नकद राशि","Funds currently held in bank":"बैंक में वर्तमान राशि","Group expenses incurred":"समूह द्वारा किया गया खर्च","Interest + penalties earned":"अर्जित ब्याज + जुर्माना",
  "Asset / Loan Outflows":"संपत्ति / ऋण निकासी","Only loan disbursements and asset/investment payouts":"केवल ऋण वितरण और संपत्ति/निवेश भुगतान","Cash Outflow":"नकद निकासी","Bank Outflow":"बैंक निकासी",
  "View Breakdown":"विवरण देखें","Group Account Operations":"समूह खाता संचालन","Member BC Contribution":"सदस्य बीसी किस्त / सदस्य किस्त","Closing Balance":"अंतिम शेष","Interest Collected":"संग्रहित ब्याज","Active Loans":"सक्रिय ऋण","Profit Analysis":"लाभ विश्लेषण","Expenses Ledger":"खर्च लेजर","Loan Management":"ऋण प्रबंधन","Accounting Controls":"लेखा नियंत्रण",
  "My Total Value":"मेरा कुल मूल्य","Regular BC Kist + my earned profit share":"नियमित बीसी किस्त + मेरा अर्जित लाभ हिस्सा","My Active Balance":"मेरा सक्रिय शेष","Regular installments + active profit earned":"नियमित किस्तें + अर्जित सक्रिय लाभ","My Expenses":"मेरे खर्च","Group expenses allocated by active shares":"सक्रिय शेयर के अनुसार समूह खर्च","My Profit":"मेरा लाभ","Group profit allocated by active shares":"सक्रिय शेयर के अनुसार समूह लाभ","My Regular BC Kist":"मेरी नियमित बीसी किस्त","Total regular installments paid":"अब तक जमा नियमित किस्तें",
  "My Loan Tracker":"मेरा ऋण ट्रैकर","Principal, interest and tenure tracking":"बैंक-शैली मूलधन, ब्याज और अवधि ट्रैकिंग","Principal Paid":"जमा मूलधन","Interest Paid":"जमा ब्याज","remaining":"बाकी","due":"देय","principal repaid":"मूलधन चुकाया गया","Open":"खोलें",
  "My Expenses Analysis":"मेरे खर्च का विश्लेषण","My Calculated Expense Share":"मेरे हिस्से का गणना किया गया खर्च","Per-share formula":"प्रति-शेयर सूत्र","active shares":"सक्रिय शेयर","my shares":"मेरे शेयर","Group Expense":"समूह खर्च","No expense allocation records":"खर्च आवंटन का कोई रिकॉर्ड नहीं","My Profit Audit":"मेरे लाभ का ऑडिट","My Profit Share":"मेरा लाभ हिस्सा","Share allocation formula":"हिस्सा आवंटन सूत्र","Open Full Profit Audit":"पूरा लाभ ऑडिट खोलें","Open My Analytics":"मेरे विश्लेषण खोलें",
  "Kist Status":"किस्त स्थिति","Tap a status to view member-wise share reconciliation.":"स्थिति पर टैप करके सदस्य-वार शेयर मिलान देखें।","shares fully paid":"शेयर पूरी तरह जमा","shares unpaid":"शेयर बाकी","shares partially paid":"शेयर आंशिक जमा",
  "Group Profit Analysis":"समूह लाभ विश्लेषण","Group Expenses Ledger":"समूह खर्च लेजर","Closing Balance Reconciliation":"अंतिम शेष मिलान","Interest Audit":"ब्याज ऑडिट","Active Loans Management":"सक्रिय ऋण प्रबंधन","Monthly Kist Status":"मासिक किस्त स्थिति","Loading audited financial records…":"ऑडिट किए गए वित्तीय रिकॉर्ड लोड हो रहे हैं…",
  "Earned income only. Expenses and loan principal never reduce profit.":"केवल अर्जित आय। खर्च और ऋण मूलधन लाभ को कभी कम नहीं करते।","Grand Total Profit":"कुल लाभ","Loan Interest":"ऋण ब्याज","BC Penalties":"बीसी जुर्माना","Loan Penalties":"ऋण जुर्माना","Source":"स्रोत","Date":"तारीख","Reason":"कारण","Amount":"राशि","No profit records yet":"अभी कोई लाभ रिकॉर्ड नहीं है",
  "Every group expense is shown separately and never deducted from Group Profit.":"हर समूह खर्च अलग दिखाया जाता है और समूह लाभ से कभी नहीं घटाया जाता।","Grand Total Expenses":"कुल समूह खर्च","Where":"कहां","Why":"क्यों","No expense records yet":"अभी कोई खर्च रिकॉर्ड नहीं है",
  "Only loan disbursements and asset/investment payouts are included. General expenses are excluded.":"इसमें केवल ऋण वितरण और संपत्ति/निवेश भुगतान शामिल हैं। सामान्य खर्च शामिल नहीं हैं।","Total Asset / Loan Outflow":"कुल संपत्ति / ऋण निकासी","Member / Reason":"सदस्य / कारण","Loan Disbursement":"ऋण वितरण","Asset / Investment":"संपत्ति / निवेश","No asset or loan outflows yet":"अभी कोई संपत्ति या ऋण निकासी नहीं है",
  "Member-wise and loan-wise audit of every collected interest amount.":"हर संग्रहित ब्याज राशि का सदस्य-वार और ऋण-वार ऑडिट।","Grand Total Interest Collected":"कुल संग्रहित ब्याज","Member":"सदस्य","Bank / Other Interest":"बैंक / अन्य ब्याज","Member Loan Interest":"सदस्य ऋण ब्याज","No interest records yet":"अभी कोई ब्याज रिकॉर्ड नहीं है",
  "Borrower, repayment and outstanding balance tracking.":"उधारकर्ता, भुगतान और बकाया राशि ट्रैकिंग।","Principal Issued":"जारी मूलधन","Total Outstanding":"कुल बकाया","Principal Remaining":"बाकी मूलधन","Interest Due":"बकाया ब्याज","Total Interest Remaining":"कुल शेष ब्याज","Principal repayment":"मूलधन भुगतान","No active loans":"कोई सक्रिय ऋण नहीं है","Member Loan":"सदस्य ऋण",
  "Share-wise reconciliation":"शेयर-वार मिलान","Total Collection":"कुल संग्रह","Paid / Remaining":"जमा / बाकी","No members in this status":"इस स्थिति में कोई सदस्य नहीं है",
  "Opening Balance":"प्रारंभिक शेष","Net Credits":"कुल जमा","Net Debits":"कुल निकासी","Entry":"प्रविष्टि","Account":"खाता","Credit / Debit":"जमा / निकासी","Transaction":"लेन-देन",
  "Install Bharat Bachat on this device":"इस डिवाइस पर भारत बचत इंस्टॉल करें","Loan Penalty":"ऋण जुर्माना","Cash":"नकद","Bank":"बैंक"
});
Object.assign(en,{
  "Total BC Fund":"Total BC Fund","Regular BC Kist + Total Interest + Total Penalties":"Regular BC Kist + Total Interest + Total Penalties","Active Account Balance":"Active Account Balance","Cash Deposit":"Cash Deposit","Bank Deposit":"Bank Deposit","Group Profit":"Group Profit","Asset / Loan Outflows":"Asset / Loan Outflows","View Breakdown":"View Breakdown","Group Account Operations":"Group Account Operations","Member BC Contribution":"Member BC Contribution","My Total Value":"My Total Value","My Active Balance":"My Active Balance","My Expenses":"My Expenses","My Profit":"My Profit","My Regular BC Kist":"My Regular BC Kist","My Loan Tracker":"My Loan Tracker","Grand Total Profit":"Grand Total Profit","Grand Total Expenses":"Grand Total Expenses","Grand Total Interest Collected":"Grand Total Interest Collected","Opening Balance":"Opening Balance","Net Credits":"Net Credits","Net Debits":"Net Debits","Closing Balance Reconciliation":"Closing Balance Reconciliation"
});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Penalty Source":"जुर्माने का स्रोत","BC Installment":"बीसी किस्त","Loan EMI":"ऋण ईएमआई"});
Object.assign(en,{"Penalty Source":"Penalty Source","BC Installment":"BC Installment","Loan EMI":"Loan EMI"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"months remaining":"महीने बाकी","days":"दिन","Next EMI Due":"अगली ईएमआई तारीख"});
Object.assign(en,{"months remaining":"months remaining","days":"days","Next EMI Due":"Next EMI Due"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Back to Dashboard":"डैशबोर्ड पर वापस"});
Object.assign(en,{"Back to Dashboard":"Back to Dashboard"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Interest repayment":"ब्याज भुगतान"});
Object.assign(en,{"Interest repayment":"Interest repayment"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Asset / Loan Outflow":"संपत्ति / ऋण निकासी"});
Object.assign(en,{"Asset / Loan Outflow":"Asset / Loan Outflow"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

Object.assign(hi,{"Statement":"विवरण","ledger entries":"लेजर प्रविष्टियाँ","Account opening balance":"खाते का शुरुआती शेष","Reconciliation":"मिलान"});
Object.assign(en,{"Statement":"Statement","ledger entries":"ledger entries","Account opening balance":"Account opening balance","Reconciliation":"Reconciliation"});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);

// 2026-10-08 logic/UI additions
Object.assign(hi,{
  "Account Reconciliation":"खाता मिलान",
  "Member-wise Kist board":"सदस्य-वार किस्त बोर्ड",
  "Loading financial details…":"वित्तीय विवरण लोड हो रहा है…",
  "Starting group balance":"समूह की शुरुआती राशि",
  "Loan Apply Date":"ऋण आवेदन तारीख",
  "Requested Disbursal Date":"ऋण जारी करने की तारीख",
  "Eligible limit":"पात्र सीमा",
  "Available group liquidity":"उपलब्ध समूह राशि",
  "Checking group liquidity…":"समूह की उपलब्ध राशि जांची जा रही है…",
  "Group account balance is currently low":"समूह खाते का बैलेंस अभी कम है",
  "Loan requests are paused.":"ऋण अनुरोध फिलहाल रोक दिए गए हैं।",
  "Minimum Advance Apply Months":"न्यूनतम अग्रिम आवेदन महीने",
  "Loans must be requested at least":"ऋण कम से कम",
  "months in advance as per group policy.":"महीने पहले समूह नीति के अनुसार मांगा जाना चाहिए।",
  "visual system":"विजुअल सिस्टम"
});
Object.assign(en,{
  "Account Reconciliation":"Account Reconciliation",
  "Member-wise Kist board":"Member-wise Kist board",
  "Loading financial details…":"Loading financial details…",
  "Starting group balance":"Starting group balance",
  "Loan Apply Date":"Loan Apply Date",
  "Requested Disbursal Date":"Requested Disbursal Date",
  "Eligible limit":"Eligible limit",
  "Available group liquidity":"Available group liquidity",
  "Checking group liquidity…":"Checking group liquidity…",
  "Group account balance is currently low":"Group account balance is currently low",
  "Loan requests are paused.":"Loan requests are paused.",
  "Minimum Advance Apply Months":"Minimum Advance Apply Months",
  "visual system":"visual system"
});
i18n.addResourceBundle('hi','translation',hi,true,true);
i18n.addResourceBundle('en','translation',en,true,true);


Object.assign(hi, {
  "Repay Loan / किस्त जमा करें":"ऋण चुकाएँ / किस्त जमा करें",
  "Interest Recovery Progress":"ब्याज वसूली प्रगति",
  "Total Contractual Interest":"कुल अनुबंधित ब्याज",
  "Total Pending Interest":"कुल बाकी ब्याज",
  "Total Repayment Amount":"कुल वापसी राशि",
  "Estimated Auto Allocation":"अनुमानित स्वचालित विभाजन",
  "Interest first (accrued due)":"पहले देय अर्जित ब्याज",
  "Principal reduction (estimate)":"मूलधन में कमी (अनुमानित)",
  "Final allocation is calculated and validated by the server against interest scheduled through the selected payment date and any applicable penalty.":"अंतिम विभाजन सर्वर चुनी गई भुगतान तारीख तक देय ब्याज और लागू जुर्माने के अनुसार गणना व सत्यापित करेगा।",
  "Account Source":"राशि प्राप्त खाता",
  "Principal Remaining":"बाकी मूलधन",
  "Interest Payable This Month":"इस महीने देय ब्याज",
  "Interest payable through this month":"इस महीने तक देय ब्याज",
  "Early settlement waives future-month interest. Pay principal plus interest through this month and any applicable overdue penalty; the server validates the final split.":"समय से पहले पूरा ऋण चुकाने पर आगे के महीनों का ब्याज नहीं लगेगा। मूलधन, इस महीने तक का ब्याज और लागू बकाया जुर्माना जमा करें; अंतिम विभाजन सर्वर सत्यापित करेगा।"
});
Object.assign(en, {
  "Repay Loan / किस्त जमा करें":"Repay Loan / किस्त जमा करें",
  "Interest Recovery Progress":"Interest Recovery Progress",
  "Total Contractual Interest":"Total Contractual Interest",
  "Total Pending Interest":"Total Pending Interest",
  "Total Repayment Amount":"Total Repayment Amount",
  "Estimated Auto Allocation":"Estimated Auto Allocation",
  "Interest first (accrued due)":"Interest first (accrued due)",
  "Principal reduction (estimate)":"Principal reduction (estimate)",
  "Final allocation is calculated and validated by the server against interest scheduled through the selected payment date and any applicable penalty.":"Final allocation is calculated and validated by the server against interest scheduled through the selected payment date and any applicable penalty.",
  "Account Source":"Account Source",
  "Principal Remaining":"Principal Remaining",
  "Interest Payable This Month":"Interest Payable This Month",
  "Interest payable through this month":"Interest payable through this month",
  "Early settlement waives future-month interest. Pay principal plus interest through this month and any applicable overdue penalty; the server validates the final split.":"Early settlement waives future-month interest. Pay principal plus interest through this month and any applicable overdue penalty; the server validates the final split."
});


// Loan management wording: keep progress labels and shortcuts language-consistent.
Object.assign(hi, {
  "Total Interest Collected":"कुल वसूल ब्याज",
  "Collected across all loans":"सभी ऋणों से वसूल ब्याज",
  "Collected across displayed loans":"दिखाए गए ऋणों से वसूल ब्याज",
  "Repay Loan":"किस्त जमा करें",
  "Recovered":"वसूल",
  "Active portfolio":"सक्रिय ऋण पोर्टफोलियो",
  "Group Loans":"समूह ऋण",
  "Expected / accrued across loans":"सभी ऋणों का अपेक्षित ब्याज",
  "Interest repayment":"ब्याज वसूली",
  "Principal repayment":"मूलधन वसूली",
  "Total Principal":"कुल मूलधन",
  "Total Outstanding":"कुल बकाया",
  "Principal Issued":"दिया गया मूलधन",
  "Interest Rate":"ब्याज दर",
  "Member Loan":"सदस्य ऋण"
});

Object.assign(hi, {
  "PDF Download & WhatsApp Share":"PDF डाउनलोड और WhatsApp पर साझा करें",
  "Call Admin / WhatsApp Admin":"संचालक को कॉल करें / WhatsApp करें",
  "Group Admin":"समूह संचालक",
  "Member Loans":"सदस्यों के ऋण",
  "Principal repayment":"मूलधन वसूली",
  "Interest repayment":"ब्याज वसूली",
  "Interest Collected":"वसूल ब्याज",
  "Interest Due":"बाकी ब्याज","Total Interest Remaining":"कुल शेष ब्याज",
  "Total Interest Collected":"कुल वसूल ब्याज",
  "Interest Recovery Progress":"ब्याज वसूली प्रगति",
  "Collected":"वसूल राशि",
  "Recovered":"वसूल",
  "Total Contractual Interest":"कुल अनुबंधित ब्याज",
  "Interest Payable This Month":"इस महीने देय ब्याज",
  "Total Repayment Amount":"कुल वापसी राशि",
  "Estimated Auto Allocation":"अनुमानित स्वचालित बँटवारा",
  "Interest payable through this month":"इस महीने तक देय ब्याज",
  "Principal reduction (estimate)":"मूलधन में कमी (अनुमानित)",
  "Early settlement waives future-month interest. Pay principal plus interest through this month and any applicable overdue penalty; the server validates the final split.":"समय से पहले पूरा भुगतान करने पर आगे के महीनों का ब्याज नहीं लगेगा। मूलधन, इस महीने तक का ब्याज और लागू विलंब जुर्माना जमा करें; अंतिम हिसाब सिस्टम जाँचेगा।",
  "Post Installment":"किस्त जमा करें",
  "Loan Repayment":"ऋण वापसी",
  "Total Interest":"कुल ब्याज",
  "Group financial dashboard is read-only for members.":"सदस्यों के लिए समूह का वित्तीय डैशबोर्ड केवल देखने हेतु है।",
  "Apply for Loan":"ऋण के लिए आवेदन",
  "My Passbook":"मेरी पासबुक",
  "Sanchalak Directory":"संचालक संपर्क सूची",
  "Call Admin":"संचालक को कॉल करें",
  "WhatsApp Admin":"संचालक को WhatsApp करें",
  "No support contacts are available yet.":"अभी संचालक संपर्क उपलब्ध नहीं हैं।",
});
Object.assign(en, {
  "Principal Outstanding":"Principal Outstanding",
  "Remaining Interest":"Remaining Interest",
  "Total Interest Collected":"Total Interest Collected",
  "Collected across all loans":"Collected across all loans",
  "Collected across displayed loans":"Collected across displayed loans",
  "Repay Loan":"Repay Loan",
  "Recovered":"Recovered",
  "Active portfolio":"Active portfolio",
  "Group Loans":"Group Loans",
  "Expected / accrued across loans":"Expected / accrued across loans",
  "Interest repayment":"Interest repayment",
  "Principal repayment":"Principal repayment",
  "Total Principal":"Total Principal",
  "Total Outstanding":"Total Outstanding",
  "Principal Issued":"Principal Issued",
  "Interest Rate":"Interest Rate",
  "Member Loan":"Member Loan"
});

Object.assign(hi, {
  "App User Guide":"ऐप उपयोगकर्ता मार्गदर्शिका",
  "A practical guide to what you can do in Bharat Bachat based on your role.":"आपकी भूमिका के अनुसार भारत बचत में उपलब्ध सुविधाओं का सरल मार्गदर्शन।",
  "Welcome to Bharat Bachat":"भारत बचत में आपका स्वागत है",
  "Your role":"आपकी भूमिका",
  "This guide explains the main screens and which actions are available to you.":"यह मार्गदर्शिका मुख्य स्क्रीन और आपकी भूमिका में उपलब्ध कार्यों को समझाती है।",
  "Dashboard and group overview":"डैशबोर्ड और समूह विवरण",
  "Members and BC Kist":"सदस्य और बीसी किस्त",
  "Loans":"ऋण",
  "Other operations and controls":"अन्य कार्य और नियंत्रण",
  "Your account and passbook":"आपका खाता और पासबुक",
  "Help and safe use":"सहायता और सुरक्षित उपयोग",
  "Need help?":"मदद चाहिए?",
  "Members should contact their group admin. Admins should verify financial records and group settings before changing any saved entry.":"सदस्य अपने समूह एडमिन से संपर्क करें। किसी भी सहेजी गई प्रविष्टि को बदलने से पहले एडमिन वित्तीय रिकॉर्ड और समूह सेटिंग जाँचें।",
  "Read-only view: payment entry and receipt actions are available only to admins.":"केवल देखने की सुविधा: भुगतान दर्ज करना और रसीद की कार्रवाई केवल एडमिन कर सकते हैं।",
  "Read-only history of your active and closed loans, repayments and outstanding balances.":"आपके चालू और बंद ऋण, भुगतान और बकाया राशि का केवल-पठन इतिहास।",
  "No loan history":"ऋण इतिहास उपलब्ध नहीं है",
  "Group Total":"समूह कुल",
  "My Share":"मेरा हिस्सा",
  "Tap a status to view member-wise share reconciliation.":"सदस्य-वार शेयर विवरण देखने के लिए स्थिति चुनें।",
  "Group financial dashboard is read-only for members.":"सदस्यों के लिए समूह का वित्तीय डैशबोर्ड केवल देखने हेतु है।"
});
Object.assign(hi, {
  "Use Group Total / My Share to switch between group-wide figures and your own share.":"समूह के आँकड़ों और अपने हिस्से के बीच बदलने के लिए ‘समूह कुल / मेरा हिस्सा’ चुनें।",
  "Open Collected, Pending or Partial under Monthly Kist Status to inspect member-wise share details.":"मासिक किस्त स्थिति में ‘जमा’, ‘बाकी’ या ‘आंशिक’ चुनकर सदस्य-वार शेयर विवरण देखें।",
  "Use Financial Register, Profit, Expenses, Outflows and Active Loans drill-downs to review the supporting records.":"संबंधित रिकॉर्ड देखने के लिए वित्तीय रजिस्टर, लाभ, खर्च, निकासी और सक्रिय ऋण के विवरण खोलें।",
  "Open Members to review member profiles, shares and membership details.":"सदस्यों की प्रोफ़ाइल, शेयर और सदस्यता विवरण देखने के लिए ‘सदस्य’ खोलें।",
  "Use Admin → Payments to collect monthly BC Kist, select Cash or Bank, set the payment date and save.":"मासिक बीसी किस्त लेने के लिए एडमिन → भुगतान खोलें, नकद या बैंक चुनें, भुगतान की तारीख भरें और सहेजें।",
  "Use Bulk Kist for multiple members; check each share amount before saving.":"कई सदस्यों की किस्त एक साथ दर्ज करने के लिए बल्क किस्त इस्तेमाल करें और सहेजने से पहले हर शेयर की राशि जाँचें।",
  "Collected receipts can be downloaded/shared from the admin status drill-down.":"जमा स्थिति के एडमिन विवरण से रसीद डाउनलोड या साझा की जा सकती है।",
  "Review member loan requests in Admin → Loans and approve/reject them according to group policy.":"एडमिन → ऋण में सदस्य के आवेदन देखें और समूह नीति के अनुसार मंज़ूर या अस्वीकार करें।",
  "Use Group Loans to inspect loans and repayment history.":"ऋण और भुगतान इतिहास देखने के लिए ‘समूह ऋण’ खोलें।",
  "Record repayments only through the repayment action so the ledger and balances update together.":"भुगतान केवल ऋण वापसी कार्रवाई से दर्ज करें ताकि लेजर और बैलेंस एक साथ अपडेट हों।",
  "Configure loan and Kist policy from More → Loan & Kist Settings.":"अधिक → ऋण और किस्त सेटिंग में ऋण और किस्त की नीति निर्धारित करें।",
  "Use Admin → Expenses to record group expenses with category, account, date and optional proof.":"समूह खर्च दर्ज करने के लिए एडमिन → खर्च खोलें और श्रेणी, खाता, तारीख तथा चाहें तो प्रमाण जोड़ें।",
  "Use Other Interest / Penalty only for applicable entries; avoid entering a fee already posted automatically.":"अन्य ब्याज / जुर्माना केवल लागू प्रविष्टियों के लिए इस्तेमाल करें; सिस्टम द्वारा पहले से दर्ज शुल्क दोबारा न डालें।",
  "Use the Sanchalak Directory and support contacts to help members.":"सदस्यों की सहायता के लिए संचालक संपर्क सूची का उपयोग करें।",
  "Keep member credentials private and verify account/date/amount before saving any financial transaction.":"सदस्यों की लॉगिन जानकारी गोपनीय रखें और वित्तीय लेन-देन सहेजने से पहले खाता, तारीख और राशि जाँचें।",
  "In Monthly Kist Status, tap Collected, Pending or Partial to see the status of all active group members and expand a member to inspect share-wise amounts.":"मासिक किस्त स्थिति में जमा, बाकी या आंशिक चुनकर सभी सक्रिय सदस्यों की स्थिति देखें। किसी सदस्य को खोलकर शेयर-वार राशि देखें।",
  "These group status lists are read-only for members. You cannot collect payments or download/share other members’ receipts.":"समूह की ये स्थिति सूचियाँ सदस्यों के लिए केवल देखने हेतु हैं। आप भुगतान जमा नहीं कर सकते और न ही अन्य सदस्यों की रसीद डाउनलोड/साझा कर सकते हैं।",
  "Open My Passbook to review your own transactions and available passbook export/share options.":"अपने लेन-देन और उपलब्ध पासबुक डाउनलोड/साझा विकल्प देखने के लिए ‘मेरी पासबुक’ खोलें।",
  "Open My Loan / Apply for Loan to submit a request and follow its status.":"ऋण आवेदन देने और उसकी स्थिति देखने के लिए ‘मेरा ऋण / ऋण के लिए आवेदन’ खोलें।",
  "Open Group Loans to inspect the group loan history. Member access is read-only; repayment buttons are not available.":"समूह ऋण इतिहास देखने के लिए ‘समूह ऋण’ खोलें। सदस्य केवल इतिहास देख सकते हैं; भुगतान बटन उपलब्ध नहीं है।",
  "Use Sanchalak Directory from the Dashboard to call or WhatsApp your group admin, when contact details are available.":"संपर्क विवरण उपलब्ध होने पर डैशबोर्ड की संचालक संपर्क सूची से समूह एडमिन को कॉल या WhatsApp करें।",
  "Contact your group admin if a Kist status, loan balance or payment entry looks incorrect.":"किस्त की स्थिति, ऋण बैलेंस या भुगतान प्रविष्टि गलत लगे तो समूह एडमिन से संपर्क करें।",
  "Never share your PIN/password. Check the date and amount on any receipt before relying on it.":"अपना पिन/पासवर्ड कभी साझा न करें। किसी रसीद पर भरोसा करने से पहले तारीख और राशि जाँचें।"
});


Object.assign(hi, {
  "Principal Outstanding":"बकाया मूलधन",
  "Remaining Interest":"शेष ब्याज",
  "Principal reduction (estimate, before penalty)":"मूलधन में अनुमानित कमी (जुर्माने से पहले)",
  "Repayment allocation order: applicable overdue penalty, accrued interest, then principal. The estimate above excludes any penalty; the server calculates and validates the exact split.":"भुगतान का क्रम: लागू विलंब जुर्माना, अर्जित ब्याज, फिर मूलधन। ऊपर का अनुमान जुर्माना शामिल नहीं करता; सर्वर सही विभाजन की गणना और पुष्टि करता है।"
});
