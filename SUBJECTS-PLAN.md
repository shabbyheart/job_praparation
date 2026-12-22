# বিষয়ভিত্তিক শেখার পরিকল্পনা

প্রতিটি বিষয় `src/content/docs/subjects/<বিষয়>/`-এ, Networking-এর কাঠামোয়:
সিলেবাস ও অগ্রগতি → প্রতিটি টপিক ৮ ধাপে (কী শিখবো, সহজ করে বুঝি, বিস্তারিত ও উদাহরণ, মনে রাখার কৌশল, সাধারণ ভুল, এক নজরে, রিকল কার্ড, ছোট MCQ) → রিভিশন সেশন → প্রশ্নোত্তর (লিখিত) → MCQ প্র্যাকটিস → MCQ পরীক্ষা।

ডেটা ফাইল: `src/data/subjects/<বিষয়>.json` (টপিক তালিকা), `src/data/cards/<বিষয়>.json` (রিকল কার্ড), `src/data/mcq/<prefix>-practice.json` ও `<prefix>-exam.json`।
যাচাই: কোড কম্পাইল করে, SQL database-এ চালিয়ে, অঙ্ক প্রোগ্রাম দিয়ে, সাম্প্রতিক তথ্য তৈরির দিন ওয়েবে খুঁজে।

## অবস্থা

| ক্রম | বিষয় | ফোল্ডার | টপিক | অবস্থা |
|---|---|---|---|---|
| ✓ | Computer Networking (Data Comm. সহ) | `networking` | ১০ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ১ | Programming (C, Java, OOP) | `programming` | ১০ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ২ | Data Structure ও Algorithm | `dsa` | ১০ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ৩ | Database (SQL ও তত্ত্ব) | `database` | ৯ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ৪ | Operating System | `os` | ৯ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ৫ | Computer Architecture | `architecture` | ৯ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ৬ | Digital Logic | `digital-logic` | ৮ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ৭ | Software Engineering | `software-engineering` | ৮ | সম্পন্ন (২১ ডিসেম্বর ২০২৬) |
| ৮ | Security ও Emerging Tech | `security-emerging` | ৮ | সম্পন্ন (২২ ডিসেম্বর ২০২৬) |
| ৯ | গণিত (Discrete Math সহ) | `math` | ৯ | সম্পন্ন (২২ ডিসেম্বর ২০২৬; MCQ-ভিত্তিক, লিখিত প্রশ্নোত্তর নেই) |
| ১০ | English | `english` | ৭ | সম্পন্ন (২২ ডিসেম্বর ২০২৬; MCQ-ভিত্তিক) |
| ১১ | বাংলা | `bangla` | ৭ | সম্পন্ন (২২ ডিসেম্বর ২০২৬; MCQ-ভিত্তিক) |
| ১২ | সাধারণ জ্ঞান | `gk` | ৭ | সম্পন্ন (২২ ডিসেম্বর ২০২৬; সাম্প্রতিক তথ্য পরীক্ষার আগে আবার মিলিয়ে নিতে হবে) |
| ১৩ | সব বিষয় মিলিয়ে | `overall` | — | সম্পন্ন (২২ ডিসেম্বর ২০২৬; অগ্রগতি টেবিল, সাধারণ অংশ ৪০ MCQ, টেকনিক্যাল মিশ্র MCQ, মডেল টেস্ট ৩) |

## টপিক তালিকা

- **Programming:** data type ও operator · condition, loop ও output ট্রেস · function, recursion, storage class · array ও string · pointer · structure, union, bitwise · অবশ্যই-লিখতে-হবে প্রোগ্রাম · OOP-এর মূল ধারণা · Java (constructor, modifier, overriding, abstract/interface, exception, String) · UML class diagram
- **DSA:** complexity · array ও linked list · stack ও queue · recursion ও recurrence · binary tree বৈশিষ্ট্য ও প্রমাণ · traversal থেকে tree ও array representation · BST, AVL, heap · sorting · searching ও hashing · graph (BFS, DFS, MST), P/NP
- **Database:** DBMS ও ৩-স্তর · ER diagram · key গোনা · relational algebra · SQL মৌলিক ও aggregate · GROUP BY, HAVING, join, self-join · subquery ও second highest · normalization · transaction, ACID, index, trigger, view
- **OS:** kernel, shell, system call · process ও thread · CPU scheduling · semaphore ও critical section · deadlock ও Banker's · paging · page replacement · file system ও disk scheduling · Linux কমান্ড
- **Architecture:** von Neumann ও instruction cycle · 2's complement ও IEEE 754 · addressing mode · CISC বনাম RISC · pipelining ও hazard · cache · interrupt ও DMA · RAID · 8086
- **Digital Logic:** number system ও code · Boolean algebra · K-map · NAND/NOR দিয়ে গেট · adder, MUX, decoder · latch ও flip-flop · counter ও register · FSM ও flip-flop সংখ্যা
- **Software Engineering:** SDLC মডেল · requirement · design (cohesion/coupling, MVC, design pattern) · UML diagram · testing · COCOMO ও function point · Agile, Scrum, DevOps · risk ও project management
- **Security ও Emerging:** cryptography · XSS, CSRF, SQL injection · firewall, DMZ, IDS · malware ও sandbox · IaaS/PaaS/SaaS ও virtualization · Docker ও Kubernetes · IoT, 5G, mmWave, edge · AI/ML ও blockchain
- **গণিত:** সংখ্যা ও শতকরা · লাভ-ক্ষতি · সুদ · অনুপাত ও মিশ্রণ · সময়-কাজ ও গতি · বীজগণিত · জ্যামিতি ও পরিমিতি · বিন্যাস, সমাবেশ, সম্ভাবনা · discrete math (logic, set)
- **English:** parts of speech · tense ও voice · narration · preposition · synonym ও antonym · idiom ও phrase · error correction ও সাহিত্য
- **বাংলা:** ধ্বনি ও বর্ণ · সন্ধি · সমাস · কারক ও বিভক্তি · শুদ্ধ বানান ও বাক্য · বাগধারা ও প্রবাদ · সাহিত্য
- **সাধারণ জ্ঞান:** ইতিহাস ও মুক্তিযুদ্ধ · সংবিধান ও শাসন · ভূগোল ও অর্থনীতি · জ্বালানি খাত ও পেট্রোবাংলা · আন্তর্জাতিক সংস্থা · বাংলাদেশ সাম্প্রতিক · বিশ্ব সাম্প্রতিক
