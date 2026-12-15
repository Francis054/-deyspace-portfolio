// Showcase content for the Work, Cybersecurity, Certifications and Labs sections.
// Ported unchanged from the static site (js/showcase-data.js).
export const DS_SETS = {
    "work": {
        "style": "case",
        "top": "Project viewer",
        "capsLabel": "Case file",
        "items": [
            {
                "glyph": "01",
                "vis": "report",
                "eyebrow": "Featured",
                "title": "Kanea Logistics Ltd: End-to-End Penetration Test & Security Assessment",
                "summary": "Five-day simulated penetration test of a fictional freight forwarder, ending in a 20-page report a one-person IT team could act on.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [],
                "link": {
                    "label": "Read the case file",
                    "href": "/projects/kanea-logistics-pentest"
                },
                "w": {
                    "cat": "Simulated engagement",
                    "goal": "Assess a fictional freight forwarder's exposure and incident readiness, then report findings a one-person IT team could act on.",
                    "role": "Lead tester on the bootcamp capstone (Maxim Nyansa).",
                    "scope": "Simulated client, mock authorisation; no real organisation tested.",
                    "built": [
                        "Scope, rules of engagement and mock written authorisation",
                        "Passive OSINT and active Nmap service discovery",
                        "Phishing and malware evidence analysis (SPF/DKIM/DMARC, macro lure, C2 beaconing in proxy logs)",
                        "CVSS v3.1-rated findings: 3 critical, 4 high, 3 medium (simulated)",
                        "20-page executive and technical report"
                    ],
                    "sec": [
                        "Authorised, scoped testing only; every domain and IP is simulated",
                        "Findings mapped to CWE and MITRE ATT&CK, following PTES and NIST SP 800-115",
                        "Fixes sized for a 42-person firm with one IT admin"
                    ],
                    "learn": "[PLACEHOLDER: add two or three lessons in my own words]",
                    "outcome": "Completed · Dec 2026 · simulated findings",
                    "stack": [
                        "Kali Linux",
                        "Nmap",
                        "OSINT",
                        "CVSS v3.1",
                        "MITRE ATT&CK",
                        "PTES",
                        "NIST SP 800-115"
                    ],
                    "links": [
                        {
                            "label": "Case study",
                            "href": "/projects/kanea-logistics-pentest"
                        },
                        {
                            "label": "Repository",
                            "href": "https://github.com/Francis054/kanea-logistics-pentest-and-report"
                        },
                        {
                            "label": "Report (PDF)",
                            "href": "https://github.com/Francis054/kanea-logistics-pentest-and-report/blob/main/day-5-final-report/Kanea-Logistics-Penetration-Test-Report.pdf"
                        }
                    ]
                }
            },
            {
                "glyph": "02",
                "published": false,
                "vis": "gate",
                "eyebrow": "To confirm",
                "title": "Blinks IT College: Web Application Security Assessment",
                "summary": "Web application security testing guided by OWASP, plus how Snyk and a Jenkins pipeline could catch risks earlier.",
                "chip": "Confirm",
                "tone": "plan",
                "caps": [],
                "link": {
                    "label": "Read the case file",
                    "href": "/projects/blinks-it-college-web-assessment"
                },
                "w": {
                    "cat": "Unconfirmed: check authorization",
                    "goal": "Identify application-level security weaknesses and explore how automated checks fit into the development pipeline.",
                    "role": "Tester.",
                    "scope": "[CONFIRM BEFORE PUBLISHING] Authorisation not confirmed; live-site details withheld.",
                    "built": [
                        "OWASP-guided testing for common web application weaknesses",
                        "Automated vulnerability detection with Snyk",
                        "Jenkins, to see how security checks fit into a CI/CD pipeline",
                        "Analysed results and considered remediation approaches"
                    ],
                    "sec": [
                        "Written authorisation to be confirmed before any detail is published",
                        "No findings or live-site details shown here",
                        "Focus on application-level risks, guided by OWASP"
                    ],
                    "learn": "How security testing can be built into the development lifecycle instead of happening only at the end.",
                    "outcome": "Completed · 2026 · outcome withheld until authorisation is confirmed",
                    "stack": [
                        "OWASP",
                        "Snyk",
                        "Jenkins"
                    ],
                    "links": [
                        {
                            "label": "Case study",
                            "href": "/projects/blinks-it-college-web-assessment"
                        },
                        {
                            "label": "",
                            "href": "",
                            "off": "Repository: placeholder"
                        }
                    ]
                }
            },
            {
                "glyph": "03",
                "vis": "layers",
                "eyebrow": "Software project",
                "title": "School-Fee Management SaaS: Backend",
                "summary": "Backend for a school-fee app: authentication, REST API, input validation and fee-recording workflows.",
                "chip": "[Add status]",
                "tone": "plan",
                "caps": [],
                "link": {
                    "label": "Read the case file",
                    "href": "/projects/school-fee-management-backend"
                },
                "w": {
                    "cat": "Software project",
                    "goal": "Build reliable backend logic for recording school fees.",
                    "role": "Backend developer, personal project.",
                    "scope": "[PLACEHOLDER: confirm the stack and who the app is for.]",
                    "built": [
                        "User authentication",
                        "REST API endpoints",
                        "Input validation",
                        "Database interactions",
                        "Workflows that record fee payments"
                    ],
                    "sec": [
                        "Authentication and input validation built into the API",
                        "Authorisation and access control: [PLACEHOLDER: describe roles]",
                        "Looked for broken access control and injection while building"
                    ],
                    "learn": "A builder's view of where authentication, authorisation and input-validation weaknesses can appear in web apps and APIs.",
                    "outcome": "[Add status] · [Add year]",
                    "stack": [
                        "REST API",
                        "Authentication",
                        "Input validation",
                        "SQL"
                    ],
                    "links": [
                        {
                            "label": "Case study",
                            "href": "/projects/school-fee-management-backend"
                        },
                        {
                            "label": "",
                            "href": "",
                            "off": "Repository: placeholder"
                        },
                        {
                            "label": "",
                            "href": "",
                            "off": "Live demo: none yet"
                        }
                    ]
                }
            },
            {
                "glyph": "04",
                "vis": "ci",
                "eyebrow": "Lab",
                "title": "Secure CI Pipeline Lab: SAST and SCA in Jenkins",
                "summary": "Jenkins jobs that run Dependency-Check, Snyk and Semgrep to surface vulnerable dependencies and insecure code patterns.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [],
                "link": {
                    "label": "Read the case file",
                    "href": "/projects/jenkins-devsecops-pipeline-lab"
                },
                "w": {
                    "cat": "Authorized practical exercise",
                    "goal": "Run SAST and SCA checks automatically in a CI pipeline.",
                    "role": "Lab exercise in the bootcamp's AppSec and DevSecOps module.",
                    "scope": "Bootcamp lab environment.",
                    "built": [
                        "Jenkins freestyle jobs",
                        "OWASP Dependency-Check and Snyk for software composition analysis (SCA)",
                        "Semgrep for static analysis (SAST)",
                        "Dependency vulnerabilities and insecure code patterns surfaced in the pipeline"
                    ],
                    "sec": [
                        "Security checks run as part of the pipeline, not at the end",
                        "SCA covers vulnerable dependencies; SAST covers insecure code patterns"
                    ],
                    "learn": "How SAST and SCA complement each other, and why checks are more useful when they run on every build.",
                    "outcome": "Completed · bootcamp lab",
                    "stack": [
                        "Jenkins",
                        "Semgrep",
                        "OWASP Dependency-Check",
                        "Snyk"
                    ],
                    "links": [
                        {
                            "label": "Case study",
                            "href": "/projects/jenkins-devsecops-pipeline-lab"
                        },
                        {
                            "label": "",
                            "href": "",
                            "off": "Repository: placeholder"
                        }
                    ]
                }
            },
            {
                "glyph": "05",
                "vis": "goat",
                "eyebrow": "Personal lab",
                "title": "OWASP WebGoat: Web Vulnerabilities from the Inside",
                "summary": "WebGoat exercises on injection, authentication and broken access control, seen from the attacker's and the developer's side.",
                "chip": "Ongoing",
                "tone": "wip",
                "caps": [],
                "link": {
                    "label": "Read the case file",
                    "href": "/projects/owasp-webgoat-practice"
                },
                "w": {
                    "cat": "Personal lab",
                    "goal": "Understand common web vulnerabilities from both the attacker's and the developer's side.",
                    "role": "Self-directed practice.",
                    "scope": "Local lab; deliberately vulnerable training app.",
                    "built": [
                        "Injection exercises",
                        "Authentication exercises",
                        "Broken access control exercises",
                        "Read the HTTP requests and responses involved"
                    ],
                    "sec": [
                        "Local lab only, on a deliberately insecure app",
                        "Focus on how input validation and authorisation logic fail"
                    ],
                    "learn": "Reading these flaws as a developer as well as a tester, and what the fix looks like in code.",
                    "outcome": "Ongoing practice",
                    "stack": [
                        "OWASP WebGoat",
                        "OWASP Top 10",
                        "HTTP"
                    ],
                    "links": [
                        {
                            "label": "Case study",
                            "href": "/projects/owasp-webgoat-practice"
                        },
                        {
                            "label": "",
                            "href": "",
                            "off": "Repository: placeholder"
                        }
                    ]
                }
            },
            {
                "glyph": "06",
                "vis": "recon",
                "eyebrow": "Lab",
                "title": "Network Recon and Vulnerability Scanning Labs",
                "summary": "Nmap discovery and service scans plus Nessus scans of lab hosts, triaged by severity.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [],
                "link": {
                    "label": "Read the case file",
                    "href": "/projects/recon-and-scanning-labs"
                },
                "w": {
                    "cat": "Authorized practical exercise",
                    "goal": "Map a lab attack surface and triage scanner output by risk.",
                    "role": "Lab exercise in the bootcamp's network security and vulnerability assessment work.",
                    "scope": "Bootcamp lab hosts only; no third-party systems.",
                    "built": [
                        "Nmap host discovery and port and service scanning",
                        "Nessus scans of lab hosts",
                        "Reviewed the output and ranked results by severity"
                    ],
                    "sec": [
                        "Lab hosts only; no third-party systems were scanned",
                        "Separated likely real issues from scanner noise"
                    ],
                    "learn": "Scanner output is a starting point: the real work is confirming what matters and ranking it by risk.",
                    "outcome": "Completed · bootcamp lab",
                    "stack": [
                        "Kali Linux",
                        "Nmap",
                        "Nessus",
                        "OpenVAS"
                    ],
                    "links": [
                        {
                            "label": "Case study",
                            "href": "/projects/recon-and-scanning-labs"
                        },
                        {
                            "label": "",
                            "href": "",
                            "off": "Report link: placeholder"
                        }
                    ]
                }
            }
        ]
    },
    "cyber": {
        "style": "focus",
        "top": "Focus area",
        "capsLabel": "Discipline",
        "items": [
            {
                "glyph": "01",
                "eyebrow": "Focus 01",
                "title": "Web & API security testing",
                "summary": "OWASP-guided testing of authentication, access control and input handling, on lab targets and training exercises.",
                "chip": "Lab & training",
                "tone": "ok",
                "link": {
                    "label": "See related work",
                    "href": "/portfolio#work"
                },
                "f": {
                    "practise": "Authentication, access control and input handling, practised on lab targets and bootcamp exercises. Not client work.",
                    "tools": [
                        "OWASP Top 10",
                        "Burp Suite (lab exposure)",
                        "HTTP analysis"
                    ],
                    "exercises": [
                        "Personal lab · OWASP WebGoat on my own machine",
                        "Bootcamp · training exercises only, not a client engagement"
                    ],
                    "habit": "Treat a 200 as a clue. Check the object is scoped to the caller before calling it safe.",
                    "level": "Lab exposure",
                    "term": [
                        "GET /api/v1/invoices/1043",
                        "HTTP/1.1 200 OK",
                        "[!] not scoped to caller"
                    ]
                }
            },
            {
                "glyph": "02",
                "eyebrow": "Focus 02",
                "title": "Vulnerability assessment & reporting",
                "summary": "Find, validate and rank weaknesses, then write them up for the people who have to fix them.",
                "chip": "Bootcamp",
                "tone": "ok",
                "link": {
                    "label": "See bootcamp work",
                    "href": "/maxim-nyansa"
                },
                "f": {
                    "practise": "Discovery, manual validation, then CVSS v3.1 write-ups. Scanner output is a lead, not a finding.",
                    "tools": [
                        "Nmap",
                        "Nessus",
                        "OpenVAS",
                        "CVSS v3.1"
                    ],
                    "exercises": [
                        "Bootcamp capstone · Kanea Logistics, a simulated engagement (fictional client)",
                        "Bootcamp lab · Nessus and OpenVAS results triaged by hand"
                    ],
                    "habit": "Nothing goes in a report until I can reproduce it and show evidence.",
                    "level": "Bootcamp practice",
                    "term": [
                        "Nmap · simulated scan",
                        "critical 3 · high 4 · medium 3",
                        "CVSS v3.1 · labelled simulated"
                    ]
                }
            },
            {
                "glyph": "03",
                "eyebrow": "Focus 03",
                "title": "Network security fundamentals",
                "summary": "Scope, written authorisation, and how hosts and services show up on a network.",
                "chip": "Foundation",
                "tone": "wip",
                "link": {
                    "label": "See certifications",
                    "href": "/portfolio#certifications"
                },
                "f": {
                    "practise": "Rules of engagement first, then passive OSINT and Nmap only inside the agreed scope.",
                    "tools": [
                        "OSINT",
                        "Nmap",
                        "WHOIS",
                        "DNS"
                    ],
                    "exercises": [
                        "Certificate · CNSF from Red Team Leaders (not an engagement)",
                        "Bootcamp lab · Nmap against lab hosts only. No third-party systems."
                    ],
                    "habit": "If I cannot point to the sentence that puts a target in scope, I do not touch it.",
                    "level": "Foundation",
                    "term": [
                        "# before any test",
                        "[+] written authorisation",
                        "[+] in-scope targets only"
                    ]
                }
            },
            {
                "glyph": "04",
                "eyebrow": "Focus 04",
                "title": "Security tooling & DevSecOps",
                "summary": "A Kali toolkit, plus security checks added to a CI pipeline in a bootcamp lab.",
                "chip": "Bootcamp lab",
                "tone": "ok",
                "link": {
                    "label": "See the labs",
                    "href": "/portfolio#labs"
                },
                "f": {
                    "practise": "Day-to-day tools on Kali, and SAST/SCA checks wired into Jenkins freestyle jobs.",
                    "tools": [
                        "Kali Linux",
                        "Semgrep",
                        "Dependency-Check",
                        "Snyk",
                        "Jenkins"
                    ],
                    "exercises": [
                        "Authorised practical exercise · Jenkins, Semgrep, Dependency-Check and Snyk in the bootcamp lab"
                    ],
                    "habit": "Run the checks on the build, not after the release.",
                    "level": "Bootcamp lab",
                    "term": [
                        "commit → Semgrep",
                        "SCA · Dependency-Check · Snyk",
                        "build · Jenkins"
                    ]
                }
            }
        ]
    },
    "certs": {
        "style": "rows",
        "top": "Credential viewer",
        "capsLabel": "Credential details",
        "items": [
            {
                "glyph": "01",
                "vis": "seal",
                "eyebrow": "Certificate",
                "title": "Certified Network Security Fundamentals (CNSF)",
                "sub": "Red Team Leaders",
                "summary": "Network security fundamentals certificate from Red Team Leaders.",
                "chip": "Earned",
                "tone": "ok",
                "caps": [
                    [
                        "Issuer",
                        "Red Team Leaders"
                    ],
                    [
                        "Status",
                        "Earned"
                    ],
                    [
                        "Issued",
                        "[Add issue date]"
                    ],
                    [
                        "Credential",
                        "[Add credential link]"
                    ]
                ],
                "link": {
                    "label": "Credential link",
                    "href": "",
                    "off": "Credential link: placeholder"
                }
            },
            {
                "glyph": "02",
                "vis": "shield",
                "eyebrow": "Course",
                "title": "Application Security in DevSecOps",
                "sub": "LinkedIn Learning · Tim Chase",
                "summary": "Course on building security into the SDLC: SAST, SCA, secrets detection and IAST concepts.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [
                    [
                        "Issuer",
                        "LinkedIn Learning"
                    ],
                    [
                        "Status",
                        "Course completed"
                    ],
                    [
                        "Date",
                        "Nov 2026"
                    ],
                    [
                        "Certificate",
                        "[Add certificate link]"
                    ]
                ],
                "link": {
                    "label": "Certificate link",
                    "href": "",
                    "off": "Certificate link: placeholder"
                }
            },
            {
                "glyph": "03",
                "vis": "cube",
                "eyebrow": "Training module",
                "title": "Introduction to Academy",
                "sub": "Hack The Box Academy",
                "summary": "Introductory module on the Hack The Box Academy platform.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [
                    [
                        "Issuer",
                        "Hack The Box Academy"
                    ],
                    [
                        "Status",
                        "Module completed"
                    ],
                    [
                        "Date",
                        "2026"
                    ],
                    [
                        "Profile",
                        "[Add profile link]"
                    ]
                ],
                "link": {
                    "label": "Profile link",
                    "href": "",
                    "off": "Profile link: placeholder"
                }
            },
            {
                "glyph": "04",
                "vis": "ring",
                "eyebrow": "Certification prep",
                "title": "EXIN Cyber & IT Security Foundation",
                "sub": "EXIN · CISEF",
                "summary": "Preparing for the English-language exam. Nothing has been issued yet.",
                "chip": "In progress",
                "tone": "wip",
                "caps": [
                    [
                        "Issuer",
                        "EXIN"
                    ],
                    [
                        "Status",
                        "In preparation"
                    ],
                    [
                        "Exam",
                        "By Dec 2026"
                    ],
                    [
                        "Credential",
                        "Not yet issued"
                    ]
                ],
                "link": {
                    "label": "Credential",
                    "href": "",
                    "off": "Not yet issued"
                }
            }
        ]
    },
    "labs": {
        "style": "rows",
        "top": "Lab notebook",
        "capsLabel": "Lab notes",
        "items": [
            {
                "glyph": "01",
                "vis": "pipe",
                "eyebrow": "Authorised practical exercise",
                "title": "Secure CI pipeline lab",
                "sub": "Jenkins · SAST · SCA",
                "summary": "Configured Jenkins freestyle jobs that run OWASP Dependency-Check, Snyk and Semgrep to surface vulnerable dependencies and insecure code.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [
                    [
                        "Type",
                        "Authorised practical exercise · bootcamp"
                    ],
                    [
                        "Tools",
                        "Jenkins, Semgrep, Dependency-Check, Snyk"
                    ],
                    [
                        "Status",
                        "Completed"
                    ],
                    [
                        "Write-up",
                        "Case study on this site"
                    ]
                ],
                "link": {
                    "label": "Open lab notes",
                    "href": "/projects/jenkins-devsecops-pipeline-lab"
                }
            },
            {
                "glyph": "02",
                "vis": "web",
                "eyebrow": "Personal lab",
                "title": "OWASP WebGoat practice",
                "sub": "Injection · auth · access control",
                "summary": "Working through WebGoat on my own machine to see how each flaw arises in code and is fixed.",
                "chip": "Ongoing",
                "tone": "wip",
                "caps": [
                    [
                        "Type",
                        "Personal lab"
                    ],
                    [
                        "Tools",
                        "OWASP WebGoat, browser, HTTP"
                    ],
                    [
                        "Status",
                        "Ongoing practice"
                    ],
                    [
                        "Write-up",
                        "Case study on this site"
                    ]
                ],
                "link": {
                    "label": "Open lab notes",
                    "href": "/projects/owasp-webgoat-practice"
                }
            },
            {
                "glyph": "03",
                "vis": "net",
                "eyebrow": "Authorised practical exercise",
                "title": "Network recon & vulnerability scanning",
                "sub": "Nmap · Nessus · OpenVAS",
                "summary": "Discovery and service scans plus vulnerability scans against lab hosts, triaged by severity.",
                "chip": "Completed",
                "tone": "ok",
                "caps": [
                    [
                        "Type",
                        "Authorised practical exercise · bootcamp"
                    ],
                    [
                        "Tools",
                        "Kali Linux, Nmap, Nessus, OpenVAS"
                    ],
                    [
                        "Status",
                        "Completed"
                    ],
                    [
                        "Write-up",
                        "Case study on this site"
                    ]
                ],
                "link": {
                    "label": "Open lab notes",
                    "href": "/projects/recon-and-scanning-labs"
                }
            },
            {
                "glyph": "04",
                "vis": "ble",
                "eyebrow": "Personal lab",
                "title": "Bluetooth LE lab",
                "sub": "Ubertooth One · Kali",
                "summary": "Setting up an Ubertooth One radio to study Bluetooth Low Energy traffic from my own devices.",
                "chip": "In setup",
                "tone": "wip",
                "caps": [
                    [
                        "Type",
                        "Personal lab · own devices only"
                    ],
                    [
                        "Tools",
                        "Ubertooth One, Kali Linux"
                    ],
                    [
                        "Status",
                        "In setup · Dec 2026"
                    ],
                    [
                        "Write-up",
                        "[PLACEHOLDER] not started"
                    ]
                ],
                "link": {
                    "label": "Write-up",
                    "href": "",
                    "off": "Write-up: placeholder"
                }
            },
            {
                "glyph": "05",
                "vis": "hook",
                "eyebrow": "Training lab",
                "title": "Dynamic instrumentation with Frida",
                "sub": "Introductory",
                "summary": "Introductory exposure to Frida during the bootcamp.",
                "chip": "Intro",
                "tone": "plan",
                "caps": [
                    [
                        "Type",
                        "Training lab · bootcamp"
                    ],
                    [
                        "Tools",
                        "Frida"
                    ],
                    [
                        "Status",
                        "Introductory"
                    ],
                    [
                        "Write-up",
                        "[PLACEHOLDER] add what you instrumented"
                    ]
                ],
                "link": {
                    "label": "Write-up",
                    "href": "",
                    "off": "Write-up: placeholder"
                }
            },
            {
                "glyph": "06",
                "vis": "page",
                "eyebrow": "Personal research",
                "title": "Research notes",
                "sub": "Placeholder",
                "summary": "Short write-ups of security experiments will live here. Nothing is published yet.",
                "chip": "Placeholder",
                "tone": "plan",
                "caps": [
                    [
                        "Type",
                        "Personal research"
                    ],
                    [
                        "Tools",
                        "[PLACEHOLDER]"
                    ],
                    [
                        "Status",
                        "Not started"
                    ],
                    [
                        "Write-up",
                        "[PLACEHOLDER] nothing published"
                    ]
                ],
                "link": {
                    "label": "Notes",
                    "href": "",
                    "off": "Coming soon"
                }
            }
        ]
    }
};
