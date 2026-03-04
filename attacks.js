/**
 * Attack Scenarios - Educational Cybersecurity Simulator
 * All scenarios are purely educational. No real attacks are performed.
 */

'use strict';

/* global ATTACK_SCENARIOS */

const ATTACK_SCENARIOS = {

  // ── PHISHING ────────────────────────────────────────────────────────────────
  phishing: {
    name: 'Phishing Attack',
    description: 'Social engineering via email to trick employees into revealing credentials.',
    steps: [
      {
        title: 'RECONNAISSANCE',
        content: `
          <div class="step-section">
            <p>Gather information about <strong>{pharmacy_name}</strong> to craft a convincing email.</p>
            <ul class="step-list">
              <li>Search LinkedIn for employee names and roles</li>
              <li>Identify the pharmacy management system in use (e.g., PharmaPartners, Apotheek Systemen)</li>
              <li>Find the pharmacist's email format via public records</li>
              <li>Identify supplier relationships from public procurement notices</li>
            </ul>
            <div class="step-info">
              <span class="step-label">TACTIC:</span> Open Source Intelligence (OSINT)
            </div>
          </div>
        `,
      },
      {
        title: 'PRETEXT CREATION',
        content: `
          <div class="step-section">
            <p>Design a believable scenario targeting <strong>{pharmacy_name}</strong> staff.</p>
            <ul class="step-list">
              <li>Impersonate the Dutch Healthcare Authority (IGJ) or KNMP</li>
              <li>Create urgency: "Your pharmacy license renewal requires immediate action"</li>
              <li>Spoof sender domain: <code>noreply@igj-portal[.]nl</code></li>
              <li>Clone an existing login portal with a typo-squat domain</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Always verify sender domains and URLs before clicking links.
            </div>
          </div>
        `,
      },
      {
        title: 'EMAIL DELIVERY',
        content: `
          <div class="step-section">
            <p>Send the crafted phishing email to targeted employees.</p>
            <ul class="step-list">
              <li>Use a phishing framework (e.g., GoPhish) to track open/click rates</li>
              <li>Time the send for Monday morning — high stress, low vigilance</li>
              <li>Include a plausible PDF attachment: "License_Renewal_2026.pdf"</li>
              <li>Embed a credential-harvesting link with tracking pixel</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Email gateways with SPF/DKIM/DMARC enforcement block spoofed senders.
            </div>
          </div>
        `,
      },
      {
        title: 'CREDENTIAL HARVEST',
        content: `
          <div class="step-section">
            <p>Capture credentials submitted by <strong>{pharmacy_name}</strong> employees.</p>
            <ul class="step-list">
              <li>Cloned portal captures username + password in real-time</li>
              <li>Redirect victim to real site after harvest to avoid suspicion</li>
              <li>Attempt credential stuffing against pharmacy management portal</li>
              <li>Use harvested credentials to access patient dispensing records</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Multi-factor authentication (MFA) prevents credential-only access.
            </div>
          </div>
        `,
      },
      {
        title: 'IMPACT ANALYSIS',
        content: `
          <div class="step-section">
            <p>Understanding potential consequences for <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Unauthorised access to patient prescription history (AVG/GDPR breach)</li>
              <li>Lateral movement to pharmacy billing systems</li>
              <li>Data exfiltration of BSN numbers and medication records</li>
              <li>Mandatory breach notification to Autoriteit Persoonsgegevens within 72 hours</li>
            </ul>
            <div class="step-info educational">
              <span class="step-label">KEY LESSON:</span> Employee security awareness training is the primary defence against phishing.
            </div>
          </div>
        `,
      },
    ],
  },

  // ── RANSOMWARE ──────────────────────────────────────────────────────────────
  ransomware: {
    name: 'Ransomware Deployment',
    description: 'Encrypt critical pharmacy systems and demand payment to restore operations.',
    steps: [
      {
        title: 'INITIAL ACCESS',
        content: `
          <div class="step-section">
            <p>Gain a foothold in the <strong>{pharmacy_name}</strong> network.</p>
            <ul class="step-list">
              <li>Exploit a phishing email or brute-force exposed RDP (port 3389)</li>
              <li>Purchase initial access from an Initial Access Broker (IAB) on darknet markets</li>
              <li>Exploit unpatched VPN appliance (e.g., CVE in Pulse Secure or Fortinet)</li>
              <li>Deploy a loader via malicious macro in Word document</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Patch management, MFA on remote access, and RDP gating via VPN.
            </div>
          </div>
        `,
      },
      {
        title: 'LATERAL MOVEMENT',
        content: `
          <div class="step-section">
            <p>Move through the network to reach high-value systems at <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Use Mimikatz-style techniques to dump cached credentials from LSASS</li>
              <li>Pass-the-hash or pass-the-ticket to authenticate to other hosts</li>
              <li>Enumerate Active Directory to find domain admin accounts</li>
              <li>Move to pharmacy dispensing server and backup infrastructure</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Network segmentation, least privilege, and EDR solutions detect lateral movement.
            </div>
          </div>
        `,
      },
      {
        title: 'PRE-DEPLOYMENT',
        content: `
          <div class="step-section">
            <p>Prepare for the ransomware detonation at <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Identify and disable or delete Volume Shadow Copies (vssadmin delete shadows)</li>
              <li>Disable Windows Defender and backup agents</li>
              <li>Exfiltrate sensitive data for double-extortion leverage</li>
              <li>Stage ransomware binary on all reachable hosts via SMB shares</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Immutable backups (air-gapped or WORM storage) are the last line of defence.
            </div>
          </div>
        `,
      },
      {
        title: 'ENCRYPTION',
        content: `
          <div class="step-section">
            <p>Simultaneous encryption of all reachable drives at <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Ransomware encrypts files with AES-256 per file, RSA-4096 protects the key</li>
              <li>Targets: .pdf, .docx, database files (.mdf, .ldf), pharmacy data exports</li>
              <li>Drops ransom note: <code>README_DECRYPT.txt</code> in every directory</li>
              <li>Dispensing systems go offline — patients cannot receive prescriptions</li>
            </ul>
            <div class="step-info">
              <span class="step-label">IMPACT:</span> Healthcare ransomware attacks directly endanger patient safety.
            </div>
          </div>
        `,
      },
      {
        title: 'IMPACT &amp; RECOVERY',
        content: `
          <div class="step-section">
            <p>Consequences and recovery path for <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Average healthcare ransomware recovery cost: €1.85M (Sophos 2024)</li>
              <li>Average downtime: 22 days for healthcare organisations</li>
              <li>Mandatory NCSC-NL incident reporting for critical infrastructure</li>
              <li>Recovery requires clean backups, forensic investigation, and system rebuild</li>
            </ul>
            <div class="step-info educational">
              <span class="step-label">KEY LESSON:</span> The 3-2-1 backup rule and regular restore testing are essential for ransomware resilience.
            </div>
          </div>
        `,
      },
    ],
  },

  // ── SQL INJECTION ───────────────────────────────────────────────────────────
  sqli: {
    name: 'SQL Injection',
    description: 'Exploit web application input fields to extract data from backend databases.',
    steps: [
      {
        title: 'TARGET ENUMERATION',
        content: `
          <div class="step-section">
            <p>Identify web-facing applications belonging to <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Search for patient portals, online prescription services, or appointment systems</li>
              <li>Use passive DNS tools (Shodan, Censys) to map the attack surface</li>
              <li>Identify the technology stack: PHP/MySQL, ASP.NET/MSSQL, etc.</li>
              <li>Scan for login forms, search fields, and URL parameters</li>
            </ul>
            <div class="step-info">
              <span class="step-label">TACTIC:</span> Passive reconnaissance avoids alerting IDS/WAF systems.
            </div>
          </div>
        `,
      },
      {
        title: 'INJECTION TESTING',
        content: `
          <div class="step-section">
            <p>Test input fields at <strong>{pharmacy_name}</strong> for SQL injection vulnerabilities.</p>
            <ul class="step-list">
              <li>Inject a single quote <code>'</code> to provoke a database error</li>
              <li>Use boolean-based payloads: <code>' OR 1=1--</code></li>
              <li>Try time-based blind SQLi: <code>'; WAITFOR DELAY '0:0:5'--</code></li>
              <li>Use automated tool (sqlmap) to confirm and classify the vulnerability</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Parameterised queries (prepared statements) completely prevent SQL injection.
            </div>
          </div>
        `,
      },
      {
        title: 'DATABASE EXTRACTION',
        content: `
          <div class="step-section">
            <p>Extract sensitive data from the <strong>{pharmacy_name}</strong> database.</p>
            <ul class="step-list">
              <li>Enumerate table names from <code>information_schema.tables</code></li>
              <li>Identify patient table: <code>patients</code>, <code>prescriptions</code>, <code>orders</code></li>
              <li>Dump columns: BSN numbers, full names, medications, dosage history</li>
              <li>Extract admin credentials from user/auth tables</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Principle of least privilege — database users should only access needed tables.
            </div>
          </div>
        `,
      },
      {
        title: 'PRIVILEGE ESCALATION',
        content: `
          <div class="step-section">
            <p>Escalate access from database to operating system at <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>If DB runs as SA/root, use <code>xp_cmdshell</code> (MSSQL) for OS command execution</li>
              <li>Write a webshell: <code>INTO OUTFILE '/var/www/html/shell.php'</code></li>
              <li>Achieve Remote Code Execution (RCE) on the web server</li>
              <li>Pivot into the internal pharmacy network from the DMZ</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> WAF rules, database activity monitoring, and network segmentation limit blast radius.
            </div>
          </div>
        `,
      },
      {
        title: 'IMPACT ASSESSMENT',
        content: `
          <div class="step-section">
            <p>Regulatory and patient impact of the breach at <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Dutch GDPR (AVG) breach: notification required within 72 hours to AP</li>
              <li>Healthcare-specific obligations under NEN 7510 / ISO 27001</li>
              <li>Patient medication records classified as "special category" data under GDPR</li>
              <li>Potential criminal liability for the pharmacy under Article 32 GDPR</li>
            </ul>
            <div class="step-info educational">
              <span class="step-label">KEY LESSON:</span> OWASP Top 10 A03 — SQL Injection remains preventable with input validation and parameterised queries.
            </div>
          </div>
        `,
      },
    ],
  },

  // ── MAN-IN-THE-MIDDLE ───────────────────────────────────────────────────────
  mitm: {
    name: 'Man-in-the-Middle',
    description: 'Intercept communications between the pharmacy and its suppliers or systems.',
    steps: [
      {
        title: 'NETWORK POSITIONING',
        content: `
          <div class="step-section">
            <p>Position between <strong>{pharmacy_name}</strong> and its communication partners.</p>
            <ul class="step-list">
              <li>Gain access to the local network (Wi-Fi eavesdropping, rogue AP, ARP spoofing)</li>
              <li>Alternatively: compromise the pharmacy's ISP-side router</li>
              <li>Target the communication channel to KNMP, wholesalers, or health insurers</li>
              <li>Use tools like Ettercap or Bettercap for ARP cache poisoning on LAN</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Network monitoring and 802.1X port authentication prevent unauthorised LAN access.
            </div>
          </div>
        `,
      },
      {
        title: 'TRAFFIC INTERCEPTION',
        content: `
          <div class="step-section">
            <p>Capture data flowing to and from <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Capture unencrypted HTTP traffic containing prescription order data</li>
              <li>Attempt SSL stripping to downgrade HTTPS connections</li>
              <li>Monitor DNS queries to map all external connections</li>
              <li>Intercept EDI (Electronic Data Interchange) messages to drug wholesalers</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> HSTS (HTTP Strict Transport Security) prevents SSL stripping attacks.
            </div>
          </div>
        `,
      },
      {
        title: 'TLS DECRYPTION ATTEMPT',
        content: `
          <div class="step-section">
            <p>Attempt to decrypt TLS-protected traffic at <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Generate a rogue certificate using a self-signed CA</li>
              <li>Present forged certificate to the pharmacy client — success if cert pinning absent</li>
              <li>Forward traffic to legitimate server using valid cert — transparent proxy</li>
              <li>Decrypt and re-encrypt all traffic, logging plaintext credentials and data</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Certificate pinning and Certificate Transparency logs detect rogue certificates.
            </div>
          </div>
        `,
      },
      {
        title: 'DATA MANIPULATION',
        content: `
          <div class="step-section">
            <p>Tamper with intercepted data flowing through <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Modify prescription order quantities (dosage tampering)</li>
              <li>Alter supplier invoices to redirect bank transfers (BEC fraud)</li>
              <li>Inject fraudulent prescription authorisations into ordering stream</li>
              <li>Modify health insurer reimbursement claim amounts</li>
            </ul>
            <div class="step-info">
              <span class="step-label">IMPACT:</span> Data integrity attacks in healthcare can directly harm patients through incorrect medication dispensing.
            </div>
          </div>
        `,
      },
      {
        title: 'DETECTION &amp; LESSONS',
        content: `
          <div class="step-section">
            <p>How <strong>{pharmacy_name}</strong> could detect and prevent MITM attacks.</p>
            <ul class="step-list">
              <li>Network anomaly detection: unexpected ARP table changes</li>
              <li>Certificate transparency monitoring via cert-spotter or similar</li>
              <li>Endpoint DNS-over-HTTPS (DoH) to prevent DNS spoofing</li>
              <li>VPN or Zero Trust Network Access (ZTNA) for all supplier connections</li>
            </ul>
            <div class="step-info educational">
              <span class="step-label">KEY LESSON:</span> End-to-end encryption with mutual TLS (mTLS) authentication provides strong protection against MITM attacks.
            </div>
          </div>
        `,
      },
    ],
  },

  // ── SUPPLY CHAIN ────────────────────────────────────────────────────────────
  'supply-chain': {
    name: 'Supply Chain Attack',
    description: 'Compromise pharmacy software through trusted vendors or update mechanisms.',
    steps: [
      {
        title: 'VENDOR IDENTIFICATION',
        content: `
          <div class="step-section">
            <p>Identify software suppliers used by <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Research common Dutch pharmacy management systems: PharmaPartners, Medicom, Pharmacom</li>
              <li>Identify third-party integrations: lab systems, GP portals, insurer connections</li>
              <li>Map the software update and patch delivery infrastructure</li>
              <li>Find shared hosting or SaaS providers serving multiple pharmacies</li>
            </ul>
            <div class="step-info">
              <span class="step-label">TACTIC:</span> Compromising one vendor yields access to all their pharmacy customers simultaneously.
            </div>
          </div>
        `,
      },
      {
        title: 'VENDOR COMPROMISE',
        content: `
          <div class="step-section">
            <p>Infiltrate the software vendor supplying <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Target the vendor's CI/CD pipeline (Jenkins, GitHub Actions, Azure DevOps)</li>
              <li>Compromise a developer account via phishing or credential stuffing</li>
              <li>Gain write access to the software build repository</li>
              <li>Alternatively: compromise the software signing key or update server</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Vendors should enforce MFA, code signing, and reproducible builds.
            </div>
          </div>
        `,
      },
      {
        title: 'MALICIOUS CODE INJECTION',
        content: `
          <div class="step-section">
            <p>Insert malicious code into the software update pipeline targeting <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Inject a backdoor into a legitimate software module (SolarWinds-style)</li>
              <li>Activate malicious code only when deployed in pharmacy environments</li>
              <li>Use environment fingerprinting to avoid detection in vendor's own test environment</li>
              <li>Backdoor signed update packages to bypass integrity checks</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Software Bill of Materials (SBOM) and binary analysis help detect unexpected code changes.
            </div>
          </div>
        `,
      },
      {
        title: 'SILENT DEPLOYMENT',
        content: `
          <div class="step-section">
            <p>Wait for automatic updates to deploy malicious code to <strong>{pharmacy_name}</strong>.</p>
            <ul class="step-list">
              <li>Malicious update automatically pushed to all pharmacies using the software</li>
              <li>Update passes digital signature verification (key was compromised)</li>
              <li>Backdoor establishes C2 beacon to attacker infrastructure</li>
              <li>Lateral movement begins: pivot to dispensing systems, patient database</li>
            </ul>
            <div class="step-info">
              <span class="step-label">DEFENSE:</span> Network monitoring for unexpected outbound connections detects C2 beaconing.
            </div>
          </div>
        `,
      },
      {
        title: 'SCALE &amp; IMPACT',
        content: `
          <div class="step-section">
            <p>Understanding the systemic impact of supply chain attacks affecting <strong>{pharmacy_name}</strong> and peers.</p>
            <ul class="step-list">
              <li>A single vendor compromise can affect hundreds of pharmacies simultaneously</li>
              <li>KNMP and NCSC-NL coordinate national response for healthcare supply chain incidents</li>
              <li>NIS2 Directive requires vendor risk management and supply chain security measures</li>
              <li>Recovery requires vendor to issue emergency patch and forensic investigation</li>
            </ul>
            <div class="step-info educational">
              <span class="step-label">KEY LESSON:</span> Third-party risk management and vendor security assessments are critical controls under NIS2 and ISO 27001.
            </div>
          </div>
        `,
      },
    ],
  },
};
