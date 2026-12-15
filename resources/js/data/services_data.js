// Services section content, copied exactly from the static index.html.
// Used as the fallback when GET /api/v1/services is unavailable.
export const SERVICES = [
    {
        "number": "01",
        "chip": "Lab & training",
        "title": "Web & API security testing",
        "description": "OWASP-guided testing of authentication, access control and input handling against lab targets and training engagements.",
        "meta": "BURP SUITE · OWASP TOP 10",
        "variant": "svc-1",
        "rain": null
    },
    {
        "number": "02",
        "chip": "Bootcamp capstone",
        "title": "Vulnerability assessment & reporting",
        "description": "Nmap discovery, Nessus and OpenVAS scans, manual validation, then CVSS v3.1-rated findings written up for the people who fix them.",
        "meta": "NMAP · NESSUS · CVSS V3.1",
        "variant": "svc-2",
        "rain": {
            "ink": "#050705",
            "opacity": "0.16"
        }
    },
    {
        "number": "03",
        "chip": "Foundation",
        "title": "Secure software development",
        "description": "A developer’s foundation in PHP & Laravel, Python, SQL and REST APIs, with validation and authorisation built in from the start.",
        "meta": "LARAVEL · PYTHON · SQL",
        "variant": "svc-3",
        "rain": {
            "ink": "#00ff41",
            "opacity": "0.18"
        }
    },
    {
        "number": "04",
        "chip": "Planned",
        "title": "AI & automation",
        "description": "Early experiments and planned prototypes. Nothing production-ready yet, and labelled that way.",
        "meta": null,
        "variant": "svc-4",
        "rain": null
    }
];
