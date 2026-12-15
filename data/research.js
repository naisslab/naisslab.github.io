// data/research.js
const researchData = [
    {
        id: 'ml-for-systems',
        title: 'ML for Systems, Systems for ML',
        description: 'Building foundational ML systems and techniques for the networked world.',
        subtopics: [
            {
                title: 'Synthetic Data for Networked Systems',
                featuredPublications: [
                    { id: 'lumen', label: "[NSDI'27] Lumen" },
                    { id: 'netdiffusion', label: "[SIGMETRICS'24] NetDiffusion" },
                    { id: 'netssm', label: "[CoNEXT'26] NetSSM" },
                    { id: 'generative-active-adaptation', label: "[CoNEXT'26] Generative Active Adaptation" },
                    { id: 'deepcap', label: "[SIGCOMM'26 Poster] DeePCAP" },
                    { id: 'tracecodec', label: "[Preprint'26] TraceCodec" },
                    { id: 'synthetic-network-data-augmentation', label: "[Preprint'26] Systemization" },
                    { id: 'tabquerybench', label: "[Preprint'26] TabQueryBench" }
                ]
            },
            {
                title: 'High-performance ML-based Network Traffic Analysis',
                featuredPublications: [
                    { id: 'cato', label: "[NSDI'25] CATO" },
                    { id: 'jiti', label: "[CoNEXT'25] JITI" },
                    { id: 'leaf', label: "[CoNEXT'23] LEAF" }
                ]
            },
            {
                title: 'Compound Model/Agent Networks',
                featuredPublications: [
                    { id: 'flowwise', label: "[SoCC'26] FlowWise" },
                    { id: 'allotrope', label: "[Preprint'26] Allotrope" },
                    { id: 'safecoop', label: "[Preprint'25] SafeCoop" }
                ]
            }
        ]
    },
    {
        id: 'security',
        title: 'Security and Privacy',
        description: 'Applying our tools to solve critical security and privacy challenges.',
        subtopics: [
            {
                title: 'Security of ML Systems and LLM Agent Networks',
                featuredPublications: [
                    { id: 'ghostaccess', label: "[MICRO'26] GhostAccess" },
                    { id: 'spliceleak', label: "[Preprint'26] SpliceLeak" },
                    { id: 'toolpulse', label: "[Preprint'26] ToolPulse" }
                ]
            },
            {
                title: 'Privacy of Synthetic Data',
                featuredPublications: [
                    { id: 'synthetic-traffic-privacy', label: "[IMC'26] Synthetic Traffic Privacy" }
                ]
            },
            {
                title: 'Security and Privacy in Smart Homes and Mobile Systems',
                featuredPublications: [
                    { id: 'tick-tells', label: "[NDSS'27] Tick Tells" },
                    { id: 'wifinger', label: "[NDSS'26] WiFinger" },
                    { id: 'iot-data-minimization', label: "[VLDB'26] IoT Data Minimization" }
                ]
            },
            {
                title: 'Wireless Attacks and Defenses in Driving Systems',
                featuredPublications: [
                    { id: 'gps-spoofing', label: "[WiSec'25] Multi-Antenna GPS Spoofing" },
                    { id: 'stars-can-tell', label: "[USENIX Security'21] Stars Can Tell" },
                    { id: 'all-your-gps', label: "[USENIX Security'18] All Your GPS Are Belong to Us" }
                ]
            }
        ]
    },
    {
        id: 'cps',
        title: 'Cyber-physical Intelligence',
        description: 'Improving interactions with the cyber-physical world.',
        subtopics: [
            {
                title: 'Augmentation and Management of Internet of Things',
                featuredPublications: [
                    { id: 'iot-data-minimization', label: "[VLDB'26] IoT Data Minimization" },
                    { id: 'wifinger', label: "[NDSS'26] WiFinger" }
                ]
            },
            {
                title: 'Activity Recognition and Sensing',
                featuredPublications: [
                    { id: 'dimo-vad', label: "[AAAI'27] DiMo-VAD" },
                    { id: 'routerweave', label: "[Preprint'26] RouterWeave" },
                    { id: 'amir', label: "[UbiComp'23] AMIR" }
                ]
            },
            {
                title: 'Intelligent Systems for Well-being',
                featuredPublications: [
                    { id: 'pulsemind', label: "[AAAI'26] PulseMind" },
                    { id: 'on-device-evidence', label: "[UbiComp'26] On-Device Evidence Gathering" },
                    { id: 'digital-phenotyping', label: "[JMIR'26] Digital Phenotyping" }
                ]
            },
            {
                title: 'Agentic Inference for Smarter Environments',
                featuredPublications: [
                    { id: 'hillinfer', label: "[Preprint'26] HillInfer" },
                    { id: 'pacc', label: "[Preprint'26] PACC" },
                    { label: "[Open Source] InferSSD", url: 'https://github.com/wici-ai/inferssd', adoption: 'Industry Adoption' }
                ]
            }
        ]
    }
];
