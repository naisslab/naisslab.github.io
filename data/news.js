// data/news.js
const newsData = [
    {
        date: 'Dec 2026',
        title: 'Our CoNEXT 2026 paper NetSSM wins the Community Award!',
        content: 'Congratulations to the authors of "NetSSM: Multi-Flow and State-Aware Network Trace Generation using State Space Models"!',
        url: 'https://doi.org/10.1145/3786289'
    },
    {
        date: 'Dec 2026',
        title: 'Prof. Liu serves on the technical program committees for both the ACM SIGCOMM 2027 main conference and its Posters & Demos track.',
        content: 'Please consider submitting your papers, posters, and demos to SIGCOMM 2027!',
        url: ''
    },
    {
        date: 'Nov 2026',
        title: 'InferSSD, our open-source collaboration with WiCi and HKUST, surpasses 1,000 GitHub stars!',
        content: 'InferSSD uses SSD storage to run large mixture-of-experts models that exceed available RAM or GPU memory. Our postdoctoral researcher He Sun and Ph.D. student Zerui Chen have contributed to the project. Thanks to our collaborators and the open-source community!',
        url: 'https://github.com/wici-ai/inferssd'
    },
    {
        date: 'Nov 2026',
        title: '"Towards an Internet of Agents with Self-evolving and Trustworthy Collaboration" receives NSFC/RGC Joint Research Scheme funding!',
        content: 'The project received HK$1,163,136 in RGC funding for four years under the 2026/27 exercise. Led by Prof. Edith Cheuk-han Ngai (HKU) and Prof. Xingwei Wang (Northeastern University), the project includes Prof. Shinan Liu as Co-I.',
        url: 'https://www.ugc.edu.hk/eng/rgc/funding_opport/nsfc/funded_research/list_award_e2026.html'
    },
    {
        date: 'Oct 2026',
        title: 'Prof. Liu joins the ACM CCS 2027, ACM IMC 2027, and ACM CoNEXT 2027 program committees.',
        content: 'Please consider submitting your papers to these conferences!',
        url: ''
    },
    {
        date: 'Oct 2026',
        title: 'Our UbiComp 2026 paper wins the Best Video Teaser Award!',
        content: 'Congratulations to the authors of "Towards On-Device Evidence Gathering for Intimate Partner Infiltration: A Feasibility Study for Joint Identity–Action Detection"!',
        url: 'https://doi.org/10.1145/3831660'
    },
    {
        date: 'Sep 2026',
        title: 'Our paper "Quantifying the Privacy Implications of High-Fidelity Synthetic Network Traffic" is accepted at ACM IMC 2026!',
        content: 'Congratulations to Van Tran and all coauthors! The paper examines privacy risks in high-fidelity synthetic network traffic.',
        url: 'https://doi.org/10.1145/3777912.3839833'
    },
    {
        date: 'Sep 2026',
        title: 'Congratulations to Dr. Xinchen Zhang on joining Northeastern University as a tenured associate professor!',
        content: 'Thank you for your contributions to NAISS Lab during your postdoctoral research. We wish you every success in your new role!',
        url: ''
    },
    {
        date: 'Jul 2026',
        title: 'Our paper "GhostAccess: Attacking the GPU on the Multi-tenant Cloud via CPU LLC under Unified Memory" is accepted at IEEE/ACM MICRO 2026!',
        content: 'Congratulations to Zihao Dan on this first-authored work! GhostAccess shows that GPU workloads can be inferred through a CPU last-level cache side channel under unified memory.',
        url: ''
    },
    {
        date: 'Jun 2026',
        title: 'Our paper "Towards On-Device Evidence Gathering for Intimate Partner Infiltration: A Feasibility Study for Joint Identity–Action Detection" is accepted to UbiComp/IMWUT 2026!',
        content: 'The paper explores whether low-privilege smartphone motion sensors can safely distinguish owners from intimate partners and detect risky actions in intimate partner infiltration scenarios.',
        url: 'https://doi.org/10.1145/3831660'
    },
    {
        date: 'Jun 2026',
        title: 'Our paper "Generative Active Adaptation for Drifting Imbalanced Network Intrusion Detection" is accepted at CoNEXT 2026!',
        content: 'The paper develops generative active adaptation methods for network intrusion detection under drift and class imbalance.',
        url: 'https://doi.org/10.1145/3830389'
    },
    {
        date: 'Jun 2026',
        title: 'Prof. Liu is invited to serve on the USENIX Security 2027 program committee.',
        content: 'This service role supports the broader systems security and privacy research community.',
        url: ''
    },
    {
        date: 'Jun 2026',
        title: 'A Smart Traffic Fund project on recognising road works and temporary traffic arrangements has been approved.',
        content: 'Prof. Liu serves as Co-I on the project.',
        url: ''
    },
    {
        date: 'Jun 2026',
        title: 'Prof. Liu is awarded RMB 500,000 in GPU Research Compute from Miracle Plus.',
        content: 'This support, awarded with a 1.5% acceptance rate, will provide GPU compute for multiple research projects across NAISS Lab.',
        url: ''
    },
    {
        date: 'Apr 2026',
        title: 'Our paper "FlowWise: Stateful Fast-Slow Model Serving for Streaming Traffic Intelligence" is accepted at SoCC\'26!',
        content: 'FlowWise: Stateful Fast-Slow Model Serving for Streaming Traffic Intelligence will appear in the ACM Symposium on Cloud Computing program in Singapore, November 18-20, 2026.',
        url: 'https://arxiv.org/pdf/2402.03694'
    },
    {
        date: 'Apr 2026',
        title: 'Prof. Liu serves on the PETS 2027 program committee, the FMSys Workshop 2026 program committee, and the 2026 ML and Systems Rising Stars selection committee.',
        content: 'These service roles support the broader privacy, systems, and machine learning research communities.',
        url: ''
    },
    { 
        date: 'Feb 2026', 
        title: 'Prof. Liu has been awarded as a PI for the Faculty Interdisciplinary Fund (HKD 400,000).',
        content: 'This support will help advance interdisciplinary research initiatives at NAISS Lab. Thanks to the Faculty and department for this generous support!',
        url: '' 
    },
    { 
        date: 'Jan 2026', 
        title: 'Prof. Liu is invited to give a talk at the Harvard AI and Robotics Seminar!',
        content: 'Excited to share on "The Promise of Generative Synthetic Data for Networked Intelligent Systems", which highlights our latest works on generative AI for networking and systems.',
        url: 'https://wang.hms.harvard.edu/news/professor-shinan-liu-seminar/' 
    },
    { 
        date: 'Jan 2026', 
        title: 'Prof. Liu serves as a TPC member for SIGCOMM, CCS, IMC, and PETS 2026.',
        content: 'Please consider submitting your papers to these venues!',
        url: '' 
    },
    { 
        date: 'Dec 2025', 
        title: 'Our paper "WiFinger: Fingerprinting Noisy IoT Event Traffic Using Packet-level Sequence Matching" is accepted at NDSS 2026!', 
        content: 'A Non-ML technique for wireless fingerprinting of IoT event traffic under high noise, designed from first principles.',
        url: 'https://www.ndss-symposium.org/ndss-paper/wifinger-fingerprinting-noisy-iot-event-traffic-using-packet-level-sequence-matching/'
    },
    { 
        date: 'Dec 2025', 
        title: 'NAISS Lab attended CoNEXT 2025 and Mobicom 2025, both located in Hong Kong!', 
        content: 'We had a great time sharing our work and connecting with other researchers in the field.',
        url: '' 
    },
    { 
        date: 'Sept 2025', 
        title: 'Our paper "JITI: Dynamic Model Serving for Just-in-Time Traffic Inference" is accepted at CoNEXT 2025!', 
        content: 'A multi-year effort to adaptively serve ML models for network traffic classifications.',
        url: 'https://doi.org/10.1145/3768992'
    },
    { 
        date: 'Aug 2025', 
        title: 'Our paper "Algorithmic Data Minimization for Machine Learning over Internet-of-Things Data Streams" is accepted at VLDB 2026!', 
        content: 'This paper discussed the effective data minimization for more privacy in the context of IoT.',
        url: 'https://www.vldb.org/pvldb/vol18/p5652-shaowang.pdf'
    },
    { 
        date: 'Aug 2025', 
        title: 'Prof. Liu officially onboards the Department of DASE at HKU!',
        content: 'NAISS Lab officially kicks off, we are thrilled to welcome everyone on board.',
        url: 'https://www.dase.hku.hk/people/s-n-liu' 
    },
    { 
        date: 'Jul 2025', 
        title: 'Paper on GPS Spoofing Attack wins Best Paper Award at ACM WiSec!', 
        content: 'Our work was recognized for its novel approach to spoof GPS systems using multiple antennas.',
        url: 'https://wisec2025.gmu.edu/awards/' 
    },
    { 
        date: 'May 2025', 
        title: 'Prof. Liu named 2025 ML and Systems Rising Star.',
        content: 'Congratulations to our director for this prestigious recognition.',
        url: 'https://mlcommons.org/2025/06/2025-mlc-rising-stars/' 
    }
];
