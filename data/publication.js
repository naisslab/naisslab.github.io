const publicationsData = [
    // =================================================================
    // ========================== Preprints ============================
    // =================================================================
    {
        year: 2026,
        type: 'Preprint',
        area: ['security'],
        id: 'toolpulse',
        title: 'ToolPulse: Side-Channel Eavesdropping on Tool-Using LLM Agents',
        authors: 'Zihao Dan, Jinyu Zhang, Jinzhao Lian, Yun Chen, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2611.25470' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems'],
        id: 'allotrope',
        title: 'Unifying Mixed-Precision KV Cache Policies for LLM Serving with Allotrope',
        authors: 'Minghao Gan, He Sun, Yapeng Jiang, Chuan Wu, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2612.14202' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems'],
        id: 'synthetic-network-data-augmentation',
        title: 'A Systematization of Synthetic Network Data Augmentation',
        authors: 'Zerui Chen, Xinchen Zhang, Fenghao Dong, Yucheng Yin, Vyas Sekar, Shinan Liu',
        venue: 'In Submission',
        links: {
            pdf: 'https://arxiv.org/pdf/2612.03911'
        }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems'],
        id: 'tracecodec',
        title: 'TraceCodec: A Compiler-Backed Neural Codec for Stateful Multi-Flow Network Traffic Traces',
        authors: 'Junhui Ding, Xinchen Zhang, Xiaohui Xie, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2605.29941' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems'],
        id: 'tabquerybench',
        title: 'TabQueryBench: A Query-Centric Benchmark for Synthetic Tabular Data',
        authors: 'Jialin Zhang, Fenghao Dong, Yajie Zhou, Vyas Sekar, Shinan Liu',
        venue: 'In Submission',
        adoption: 'Industry Adoption',
        links: {
            pdf: 'https://arxiv.org/pdf/2607.03926',
            code: 'https://github.com/TabQueryBench/TabQueryBench',
            dockerData: 'https://huggingface.co/datasets/TabQueryBench2026/TabQueryBench/tree/main',
            blog: 'https://www.rockfish.ai/resources/blogs/beyond-statistical-similarity',
            adoption: 'https://www.rockfish.ai/resources/blogs/rockfish-achieves-a-third-of-the-gpu-cost-at-greater-fidelity'
        }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems', 'cps'],
        id: 'routerweave',
        title: 'RouterWeave: A Unified Observation Layer for Cross-Platform Activity Analysis via Home Routers',
        authors: 'Chengeng Liu, Ronghua Li, Yan Long, Shinan Liu',
        venue: 'In Submission',
        links: {
            pdf: 'https://arxiv.org/pdf/2611.26134',
            code: 'https://github.com/naisslab/routerweave'
        }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems'],
        id: 'pg-sft',
        title: 'PG-SFT: Balancing Capability Acquisition and Retention in Offline Agent Fine-Tuning',
        authors: 'Ronghua Li, Zi Liang, Zhishan Li, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2610.00949' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems'],
        id: 'datacupid',
        title: 'DataCupid: Stable Matching Repair for Training Data Acquisition with Delayed Feedback',
        authors: 'He Sun, Junyuan Mao, Wenhao Jiang, Mingjun Xiao, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2610.12960' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems','security','cps'],
        id: 'pacc',
        title: 'PACC: Protocol-Aware Cross-Layer Compression for Compact Network Traffic Representation',
        authors: 'Zhaochen Guo, Tianyufei Zhou, Honghao Wang, Ronghua Li, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2602.08331' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems', 'security'],
        id: 'obfsgen',
        title: 'obfsgen: Generative Tunnel Obfuscation',
        authors: 'Kaidong Wu, Wentao Du, Shinan Liu, Diwen Xue',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2611.15019' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems', 'security'],
        id: 'sguard',
        title: 'SGuard: A Semantic Firewall for LLM Agents at the Network Gateway',
        authors: 'Cheng Li, Peichun Hua, Yibo Huang, Shihan Lin, Shinan Liu, Yunming Xiao',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2612.42606' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems', 'security'],
        id: 'spliceleak',
        title: 'Agent-Assisted Side-Channel Attacks on Non-Prefix KV Cache in RAG',
        authors: 'He Sun, Shinan Liu, Siyuan Ma, Junhao Li, Mingjun Xiao, Wenhao Jiang',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2606.21842' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems', 'cps'],
        id: 'hillinfer',
        title: 'HillInfer: Efficient Long-Context LLM Inference on the Edge with Hierarchical KV Eviction using SmartSSD',
        authors: 'He Sun, Shinan Liu, Li Li, Mingjun Xiao',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2602.18750' }
    },
    {
        year: 2026,
        type: 'Preprint',
        area: ['ml-for-systems', 'security'],
        id: 'sok-for-socs',
        title: 'A SoK for SoCs: Reading the TI Leaves on AI for Cyber Threat Intelligence Generation and Sharing',
        authors: 'Saastha Vasan, Hadjer Benkraouda, Jizhou Chen, Leyan Pan, Doguhan Yeke, Shinan Liu, Noah Spahn, Stefano Ortolani, David Evans, Christopher Kruegel, Giovanni Vigna',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2609.01174' }
    },
    {
        year: 2025,
        type: 'Preprint',
        area: ['ml-for-systems', 'security', 'cps'],
        id: 'safecoop',
        title: 'SafeCoop: Unravelling Full Stack Safety in Agentic Collaborative Driving',
        authors: 'Xiangbo Gao, Tzu-Hsiang Lin, Ruojing Song, Yuheng Wu, Kuan-Ru Huang, Zicheng Jin, Fangzhou Lin, Shinan Liu, Zhengzhong Tu',
        venue: 'In Submission',
        links: {
            pdf: 'https://www.arxiv.org/pdf/2510.18123',
            code: 'https://github.com/taco-group/SafeCoop',
            website: 'https://xiangbogaobarry.github.io/SafeCoop/'
        }
    },
    {
        year: 2025,
        type: 'Preprint',
        area: ['ml-for-systems'],
        title: 'λ-GRPO: Unifying the GRPO Frameworks with Learnable Token Preferences',
        authors: 'Yining Wang*, Jinman Zhao*, Chuangxin Zhao, Shuhao Guan, Gerald Penn, Shinan Liu',
        venue: 'In Submission',
        links: { pdf: 'https://arxiv.org/pdf/2510.06870' }
    },
    // =================================================================
    // ========================= Conference ============================
    // =================================================================
    {
        year: 2027,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'lumen',
        title: 'Lumen: Automated Switch Behavior Modeling',
        authors: 'Daqian Ding, Zhixiong Niu, Ziqian Liu, Luca Jiang-Tao Yu, Ziyu Mao, Jingyu Wang, Shinan Liu, Yongqiang Xiong, Yiming Qiu',
        venue: 'USENIX NSDI 2027',
        links: {}
    },
    {
        year: 2027,
        type: 'Conference',
        area: ['security'],
        id: 'tick-tells',
        title: 'Tick Tells: Characterizing and Exploiting Timing Side Channels in Zero-Permission Mobile Sensor Stacks',
        authors: 'Ziyu Shao, Pai Zheng, Shixuan He, Shinan Liu, Yan Long',
        venue: 'NDSS 2027',
        adoption: 'Industry Adoption',
        links: {
            website: 'https://ticktells.github.io/',
            adoption: 'https://ticktells.github.io/'
        }
    },
    {
        year: 2027,
        type: 'Conference',
        area: ['ml-for-systems', 'cps'],
        id: 'dimo-vad',
        title: 'DiMo-VAD: Disagreement-Triggered Cooperation–Debate Reasoning with Role-Aware Temporal Memory for Video Anomaly Detection',
        authors: 'Hangcheng Cao, Pengwei Wang, Guowen Xu, Ziyang He, Xinyuan Qian, Chaoshun Zuo, Haonan An, Shinan Liu, Hongwei Li',
        venue: 'AAAI 2027',
        links: {}
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems','security'],
        id: 'synthetic-traffic-privacy',
        title: 'Quantifying the Privacy Implications of High-Fidelity Synthetic Network Traffic',
        authors: 'Van Tran, Shinan Liu, Tian Li, Nick Feamster',
        venue: 'ACM IMC 2026',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3777912.3839833',
            code: 'https://github.com/VanTranHong/IMC-26-privacy-traffic-generator'
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems', 'security'],
        id: 'ghostaccess',
        title: 'GhostAccess: Attacking the GPU on the Multi-tenant Cloud via CPU LLC under Unified Memory',
        authors: 'Zihao Dan, Shinan Liu, Shuwen Deng, Yinqian Zhang, Dongsheng Wang, Yun Chen',
        venue: 'IEEE/ACM MICRO 2026',
        adoption: 'Industry Adoption',
        links: {
            pdf: 'https://www.shinan.info/wp-content/uploads/2026/10/micro2026-dan.pdf',
            adoption: 'https://www.shinan.info/wp-content/uploads/2026/10/micro2026-dan.pdf'
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['security', 'cps'],
        id: 'on-device-evidence',
        title: 'Towards On-Device Evidence Gathering for Intimate Partner Infiltration: A Feasibility Study for Joint Identity–Action Detection',
        authors: 'Weisi Yang, Shinan Liu, Feng Xiao, Nick Feamster, Stephen Xia',
        venue: 'ACM IMWUT/UbiComp 2026',
        award: 'Best Video Teaser Award',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3831660',
            award: 'https://www.ubicomp.org/ubicomp-iswc-2026/awards-all/'
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'flowwise',
        title: 'FlowWise: Stateful Fast-Slow Model Serving for Streaming Traffic Intelligence',
        authors: 'Shinan Liu, Ted Shaowang, Gerry Wan, Jeewon Chae, Jonatas Marques, Sanjay Krishnan, Nick Feamster',
        venue: 'ACM SoCC 2026',
        links: {
            pdf: 'https://arxiv.org/pdf/2402.03694',
            code: [
                { label: 'Code', url: 'https://github.com/noise-lab/FlowWise' },
                { label: 'Rust Code', url: 'https://github.com/naisslab/FlowWise-Rust' }
            ]
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems', 'security'],
        id: 'generative-active-adaptation',
        title: 'Generative Active Adaptation for Drifting Imbalanced Network Intrusion Detection',
        authors: 'Ragini Gupta, Shinan Liu, Xinchen Zhang, Ruixiao Zhang, Hadjer Benkraouda, Xinyue Hu, Phuong Cao, Nick Feamster, Klara Nahrstedt',
        venue: 'ACM CoNEXT 2026',
        links: { pdf: 'https://dl.acm.org/doi/pdf/10.1145/3830389' }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'netssm',
        title: 'NetSSM: Multi-Flow State-Aware Network Trace Generation using State-Space Models',
        authors: 'Andrew Chu, Xi Jiang, Shinan Liu, Arjun Bhagoji, Francesco Bronzino, Paul Schmitt, Nick Feamster',
        venue: 'ACM CoNEXT 2026',
        award: 'Community Award',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3786289',
            code: 'https://github.com/noise-lab/netssm',
            award: 'https://www.acm.org/conferences/best-paper-awards'
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['security', 'cps'],
        id: 'wifinger',
        title: 'WiFinger: Fingerprinting Noisy IoT Event Traffic Using Packet-level Sequence Matching',
        authors: 'Ronghua Li, Shinan Liu, Haibo Hu, Qingqing Ye, Nick Feamster',
        venue: 'NDSS 2026',
        links: {
            pdf: 'https://www.ndss-symposium.org/wp-content/uploads/2026-f1083-paper.pdf'
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems', 'cps'],
        id: 'pulsemind',
        title: 'PulseMind: A Multi-Modal Medical Model for Real-World Clinical Diagnosis',
        authors: 'Jiao Xu, Junwei Liu, Jiangwei Lao, Qi Zhu, Yunpeng Zhao, Xin Chen, Congyun Jin, Shinan Liu, Zhihong Lu, Jian Wang, Lihe Zhang, Ping Wang',
        venue: 'AAAI 2026 (Oral)',
        links: {
            pdf: 'https://ojs.aaai.org/index.php/AAAI/article/download/38106/42068',
            code: 'https://github.com/AQ-MedAI/PulseMind',
            model: 'https://huggingface.co/AQ-MedAI/PulseMind-72B'
        }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems', 'security', 'cps'],
        id: 'iot-data-minimization',
        title: 'Algorithmic Data Minimization for Machine Learning over Internet-of-Things Data Streams',
        authors: 'Ted Shaowang, Shinan Liu, Jonatas Marques, Nick Feamster, Sanjay Krishnan',
        venue: 'ACM VLDB 2026',
        links: { pdf: 'https://www.vldb.org/pvldb/vol18/p5652-shaowang.pdf' }
    },
    {
        year: 2026,
        type: 'Journal',
        area: ['ml-for-systems', 'cps'],
        id: 'digital-phenotyping',
        title: 'Digital Phenotyping via Passive Network Traffic Monitoring: Prospective Observational Study in University Students',
        authors: 'Rameen Mahmood, Donghan Hu, Annabelle David, Zachary Beattie, Jeffrey Kaye, Nabil Alshurafa, Lou Haux, Josiah Hester, Andrew Kiselica, Shinan Liu, Chenxi Qiu, Chao-Yi Wu, Danny Yuxing Huang',
        venue: 'JMIR Formative Research 2026',
        links: { pdf: 'https://formative.jmir.org/2026/1/e84618/PDF' }
    },
    {
        year: 2026,
        type: 'Conference',
        area: ['ml-for-systems'],
        title: 'LoFi: Low-Cost Early Application Filter Based on Cached ML Decisions',
        authors: 'Johann Hugon, Shinan Liu, Paul Schmitt, Nick Feamster, Francesco Bronzino',
        venue: 'NetSoft 2026',
        links: { pdf: 'https://doi.org/10.1109/NetSoft70012.2026.11603512' }
    },
    {
        year: 2025,
        type: 'Dissertation',
        area: ['ml-for-systems'],
        id: 'operational-learning-systems',
        title: 'Operational Learning Systems for Network Data Intelligence',
        authors: 'Shinan Liu',
        venue: 'Ph.D. Dissertation, University of Chicago, 2025',
        links: { website: 'https://knowledge.uchicago.edu/records/5rd5z-fkc12' }
    },
    {
        year: 2025,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'jiti',
        title: 'JITI: Dynamic Model Serving for Just-in-Time Traffic Inference',
        authors: 'Xi Jiang, Shinan Liu, Saloua Naama, Francesco Bronzino, Paul Schmitt, Nick Feamster',
        venue: 'ACM CoNEXT 2025',
        links: { pdf: 'https://dl.acm.org/doi/pdf/10.1145/3768992' }
    },
    {
        year: 2025,
        type: 'Conference',
        area: ['security', 'cps'],
        id: 'gps-spoofing',
        title: 'Distributed Multi-Antenna GPS Spoofing Attack using Off-the-shelf Devices',
        authors: 'Xiang Cheng, Hanchao Yang, Shinan Liu, Yaling Yang',
        venue: 'ACM WiSec 2025',
        award: 'Best Full Paper Award',
        links: { pdf: 'https://dl.acm.org/doi/abs/10.1145/3734477.3734706', award: '#' }
    },
    {
        year: 2025,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'cato',
        title: 'CATO: End-to-End Optimization of ML-based Traffic Analysis Pipelines',
        authors: 'Gerry Wan, Shinan Liu, Francesco Bronzino, Nick Feamster, Zakir Durumeric',
        venue: 'USENIX NSDI 2025',
        links: {
            pdf: 'https://www.usenix.org/system/files/nsdi25-wan-gerry.pdf',
            code: 'https://github.com/stanford-esrg/cato',
            slides: 'https://www.usenix.org/system/files/nsdi25_slides-wan-gerry.pdf',
            video: 'https://www.youtube.com/watch?v=k5y62PEV-S8'
        }
    },
    {
        year: 2024,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'netdiffusion',
        title: 'NetDiffusion: Network Data Augmentation Through Protocol-Constrained Traffic Generation',
        authors: 'Xi Jiang, Shinan Liu, Aaron Gember-Jacobson, Arjun Nitin Bhagoji, Paul Schmitt, Francesco Bronzino, Nick Feamster',
        venue: 'ACM SIGMETRICS 2024',
        adoption: 'Industry Adoption',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3639037',
            website: 'https://netml.io/blog/2024/netdiffusion/',
            code: 'https://github.com/noise-lab/NetDiffusion_Generator',
            media: 'https://cs.uchicago.edu/news/university-of-chicago-researchers-revolutionize-network-traffic-generation-with-ai-breakthrough/',
            adoption: 'https://patents.justia.com/patent/20260089070'
        }
    },
    {
        year: 2023,
        type: 'Conference',
        area: ['ml-for-systems'],
        id: 'leaf',
        title: 'LEAF: Navigating Concept Drift in Cellular Networks',
        authors: 'Shinan Liu, Francesco Bronzino, Paul Schmitt, Arjun Nitin Bhagoji, Nick Feamster, Hector Garcia Crespo, Timothy Coyle, Brian Ward',
        venue: 'ACM CoNEXT 2023',
        adoption: 'Industry Adoption',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3609422',
            data: 'https://forms.gle/g5pbB5qRHeBsEmZJ6',
            adoption: 'https://arxiv.org/abs/2109.03011'
        }
    },
    {
        year: 2023,
        type: 'Conference',
        area: ['cps', 'ml-for-systems'],
        id: 'amir',
        title: 'AMIR: Active Multimodal Interaction Recognition from Video Network Traffic in Connected Environments',
        authors: 'Shinan Liu, Tarun Mangla, Ted Shaowang, Jinjin Zhao, John Paparrizos, Sanjay Krishnan, Nick Feamster',
        venue: 'ACM IMWUT/UbiComp 2023',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3580818',
            website: 'http://amir-vidnet.github.io/',
            data: 'https://drive.google.com/drive/folders/1RGZQHSV3SbmfYFF6rQzN_9sI_rRtETpM'
        }
    },
    {
        year: 2023,
        type: 'Conference',
        area: ['cps', 'security'],
        title: 'Toward Identifying Home Privacy Leaks using Augmented Reality',
        authors: 'Stefany Cruz, Logan Danek, Shinan Liu, Christopher Kraemer, Zixin Wang, Nick Feamster, Danny Yuxing Huang, Yaxing Yao, Josiah Hester',
        venue: 'NDSS USEC 2023',
        links: { pdf: 'https://www.ndss-symposium.org/wp-content/uploads/2023/02/usec2023-238930-paper.pdf' }
    },
    {
        year: 2021,
        type: 'Conference',
        area: ['security', 'cps'],
        id: 'stars-can-tell',
        title: 'Stars Can Tell: A Robust Method to Defend Against GPS Spoofing Attacks using Off-the-shelf Chipset',
        authors: 'Shinan Liu*, Xiang Cheng*, Hanchao Yang, Yuanchao Shu, Xiaoran Weng, Ping Guo, Kexiong Curtis Zeng, Gang Wang, Yaling Yang',
        venue: 'USENIX Security 2021',
        adoption: 'Industry Adoption',
        links: {
            pdf: 'https://www.usenix.org/system/files/sec21-liu-shinan.pdf',
            website: 'https://sites.google.com/uchicago.edu/starscantell',
            code: 'https://drive.google.com/file/d/1RhmQq9n_O9Hz-jSJGpsEcN_ix-6T7ycJ/view?usp=sharing',
            slides: 'https://www.usenix.org/system/files/sec21_slides_liu-shinan.pdf',
            video: 'https://www.youtube.com/watch?v=FIhlBOD01pk',
            data: 'https://drive.google.com/drive/folders/1LlvrtDNnt_MIO7oNHhA9LEjyiPK8U2oT?usp=sharing',
            adoption: 'https://filebox.ece.vt.edu/~kexiong6/press.html'
        }
    },
    {
        year: 2021,
        type: 'Conference',
        area: ['cps'],
        title: 'Characterizing Service Provider Response to the COVID-19 Pandemic in the United States',
        authors: 'Shinan Liu, Paul Schmitt, Francesco Bronzino, Nick Feamster',
        venue: 'PAM 2021',
        links: {
            pdf: 'https://link.springer.com/content/pdf/10.1007/978-3-030-72582-2_2.pdf',
            video: 'https://www.youtube.com/watch?v=7CVRgFoHINA'
        }
    },
    {
        year: 2021,
        type: 'Conference',
        area: ['cps'],
        title: 'Mapping the Digital Divide: Before, During, After COVID-19',
        authors: 'Francesco Bronzino, Nick Feamster, Shinan Liu, James Saxon, Paul Schmitt',
        venue: 'TPRC 2021',
        links: { pdf: 'http://dx.doi.org/10.2139/ssrn.3786158' }
    },
    {
        year: 2018,
        type: 'Conference',
        area: ['security', 'cps'],
        id: 'all-your-gps',
        title: 'All Your GPS Are Belong to Us: Towards Stealthy Manipulation of Road Navigation Systems',
        authors: 'Kexiong Curtis Zeng, Shinan Liu, Yuanchao Shu, Dong Wang, Haoyu Li, Yanzhi Dou, Gang Wang, Yaling Yang',
        venue: 'USENIX Security 2018',
        links: {
            pdf: 'https://www.usenix.org/system/files/conference/usenixsecurity18/sec18-zeng.pdf',
            slides: 'https://www.usenix.org/sites/default/files/conference/protected-files/security18_slides_zeng.pdf',
            video: 'https://www.youtube.com/watch?v=IduM2rtlbj8',
            media: 'https://www.forbes.com/sites/thomasbrewster/2018/07/12/google-maps-gps-hack-takes-victims-to-ghost-locations/'
        }
    },
    // =================================================================
    // =========================== Workshop ============================
    // =================================================================
    {
        year: 2026,
        type: 'Workshop',
        area: ['ml-for-systems'],
        title: 'SPI: Query-Depth-Adaptive Indexing for Streaming RAG in Vector Databases',
        authors: 'Dong Liu, Yanxuan Yu, Shinan Liu',
        venue: 'VLDB VecDB 2026',
        links: { pdf: 'https://openreview.net/pdf?id=heBvuxO9vq' }
    },
    {
        year: 2025,
        type: 'Workshop',
        area: ['ml-for-systems'],
        title: 'Tackling Long-Term Network Trace Retention Challenges Using Deep Generative Compression',
        authors: 'Fenghao Dong, Yucheng Yin, Shinan Liu, Giulia Fanti, Vyas Sekar',
        venue: 'NDSS WOSOC 2025',
        links: { pdf: 'https://www.ndss-symposium.org/wp-content/uploads/wosoc25-final18.pdf' }
    },
    {
        year: 2024,
        type: 'Workshop',
        area: ['ml-for-systems'],
        title: 'Feasibility of State Space Models for Network Traffic Generation',
        authors: 'Andrew Chu, Xi Jiang, Shinan Liu, Arjun Bhagoji, Francesco Bronzino, Paul Schmitt, Nick Feamster',
        venue: 'ACM SIGCOMM NAIC 2024',
        links: { pdf: 'https://dl.acm.org/doi/pdf/10.1145/3672198.3673792' }
    },
    {
        year: 2023,
        type: 'Workshop',
        area: ['ml-for-systems'],
        title: 'Generative, High-Fidelity Network Traces',
        authors: 'Xi Jiang*, Shinan Liu*, Aaron Gember-Jacobson, Paul Schmitt, Francesco Bronzino, Nick Feamster',
        venue: 'ACM HotNets 2023',
        links: { pdf: 'https://conferences.sigcomm.org/hotnets/2023/papers/hotnets23_jiang.pdf' }
    },
    {
        year: 2022,
        type: 'Workshop',
        area: ['ml-for-systems'],
        title: 'Understanding Model Drift in a Large Cellular Network',
        authors: 'Shinan Liu, Francesco Bronzino, Paul Schmitt, Nick Feamster, Ricardo Borges, Hector Garcia Crespo, Brian Ward',
        venue: 'MLSys PACMI 2022',
        links: { pdf: 'https://www.shinan.info/wp-content/uploads/2022/05/pacmi.pdf' }
    },
    {
        year: 2022,
        type: 'Workshop',
        area: ['ml-for-systems'],
        title: 'Towards Designing Robust Efficient Classifiers for Encrypted Traffic in the Modern Internet',
        authors: 'Xi Jiang, Shinan Liu, Saloua Naama, Francesco Bronzino, Paul Schmitt, Nick Feamster',
        venue: 'M-TEN 2022',
        links: { pdf: 'https://www.ietf.org/slides/slides-mtenws-paper-towards-designing-robust-and-efficient-classifiers-for-encrypted-traffic-in-the-modern-internet-xi-jiang-et-al-00.pdf' }
    },
    {
        year: 2021,
        type: 'Workshop',
        area: ['cps'],
        title: 'Interconnection Changes in the United States',
        authors: 'Francesco Bronzino, Elizabeth Cully, Nick Feamster, Shinan Liu, Jason Livingood, Paul Schmitt',
        venue: 'IAB COVID-19 Workshop 2021',
        links: { pdf: 'https://www.ietf.org/slides/slides-covid19ws-interconnection-changes-in-the-united-states-00.pdf' }
    },
    {
        year: 2017,
        type: 'Workshop',
        area: ['security', 'cps'],
        title: 'A Practical GPS Location Spoofing Attack in Road Navigation Scenario',
        authors: 'Kexiong Curtis Zeng, Yuanchao Shu, Shinan Liu, Yanzhi Dou, Yaling Yang',
        venue: 'ACM HotMobile 2017',
        links: {
            pdf: 'https://dl.acm.org/doi/pdf/10.1145/3032970.3032983',
            video: 'https://www.youtube.com/watch?v=6UhT3gjTXp8'
        }
    },
    // =================================================================
    // ============================ Poster =============================
    // =================================================================
    {
        year: 2026,
        type: 'Poster',
        area: ['ml-for-systems'],
        id: 'deepcap',
        title: 'Poster: DeePCAP: Enabling High-Fidelity and Cost-Efficient Archival Packet Trace Storage',
        authors: 'Fenghao Dong, Yucheng Yin, Yajie Zhou, Peilin Xin, Shinan Liu, Vyas Sekar',
        venue: 'ACM SIGCOMM 2026',
        award: 'SRC 1st Place',
        links: {
            pdf: 'https://dl.acm.org/doi/abs/10.1145/3789240.3830304',
            award: 'https://conferences.sigcomm.org/sigcomm/2026/src/'
        }
    },
    {
        year: 2019,
        type: 'Poster',
        area: ['security', 'cps'],
        title: 'Poster: Security Analysis of Multi-Sensor Fusion Based Localization in Autonomous Vehicles',
        authors: 'Junjie Shen, Jun Yeon Won, Shinan Liu, Qi Alfred Chen, Alexander Veidenbaum',
        venue: 'NDSS 2019',
        award: 'Best Poster Presentation Award',
        links: { pdf: 'https://www.ndss-symposium.org/wp-content/uploads/2019/02/ndss2019posters_paper_12.pdf', award: '#' }
    }
];
