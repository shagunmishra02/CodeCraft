import { Question, QuestionType, Subject, Difficulty } from "./types.ts";

export const SUBJECT_ICONS: Record<string, string> = {
  [Subject.DSA]: "🌲",
  [Subject.DBMS]: "🗄️",
  [Subject.ComputerNetworks]: "🌐",
  [Subject.OperatingSystem]: "💻",
  [Subject.Python]: "🐍",
  [Subject.Java]: "☕",
  [Subject.CPP]: "👾",
  [Subject.C]: "⚙️",
  [Subject.SQL]: "🔍",
  [Subject.OOPs]: "🧩",
  [Subject.SoftwareEngineering]: "📐"
};

export const QUIZ_QUESTIONS: Record<string, Record<string, Question[]>> = {
  [Subject.DBMS]: {
    [Difficulty.Easy]: [
      {
        id: "dbms_e1",
        type: QuestionType.MCQ,
        text: "What does DBMS stand for?",
        options: [
          "Database Management System",
          "Data Business Management System",
          "Database Monitor Management System",
          "Decentralized Backup Management Solution"
        ],
        correctAnswers: [0],
        explanation: "DBMS stands for Database Management System, software used to manage databases."
      },
      {
        id: "dbms_e2",
        type: QuestionType.MCQ,
        text: "Which of the following is a key requirement of a primary key?",
        options: [
          "Can contain NULL values",
          "Must be unique and NOT NULL",
          "Can have duplicated values",
          "Must be a numeric data type"
        ],
        correctAnswers: [1],
        explanation: "A primary key is a unique identifier for a table row and must be both unique and non-null."
      },
      {
        id: "dbms_e3",
        type: QuestionType.MCQ,
        text: "Which operator is used for pattern matching in SQL queries?",
        options: ["EXISTS", "BETWEEN", "LIKE", "IN"],
        correctAnswers: [2],
        explanation: "The LIKE operator is used in a WHERE clause to search for a specified pattern in a column."
      },
      {
        id: "dbms_e4",
        type: QuestionType.MultipleSelect,
        text: "Which of these are valid DDL commands in SQL? (Select all that apply)",
        options: ["SELECT", "CREATE", "ALTER", "INSERT"],
        correctAnswers: [1, 2],
        explanation: "CREATE and ALTER are Data Definition Language (DDL) commands, whereas SELECT is DQL and INSERT is DML."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "dbms_m1",
        type: QuestionType.MCQ,
        text: "In the context of database transactions, what does the 'I' in ACID stand for?",
        options: ["Inconsistency", "Indexability", "Isolation", "Integrity"],
        correctAnswers: [2],
        explanation: "Isolation ensures that concurrent execution of transactions leaves the database in the same state as if transactions were executed sequentially."
      },
      {
        id: "dbms_m2",
        type: QuestionType.CaseStudy,
        text: "A design team represents a 1-to-many relationship using a junction table. What is the consequence?",
        options: [
          "It violates 1NF",
          "It is functional but introduces unnecessary table joins",
          "It causes an infinite loop in queries",
          "It is completely illegal in relational theory"
        ],
        correctAnswers: [1],
        explanation: "While junctions are required for many-to-many relationships, using them for 1-to-many is valid but sub-optimal as it adds overhead of an extra table join."
      },
      {
        id: "dbms_m3",
        type: QuestionType.MCQ,
        text: "Which database design technique minimizes redundancy by splitting tables?",
        options: ["Normalization", "Indexing", "Denormalization", "Sharding"],
        correctAnswers: [0],
        explanation: "Normalization is the systematic process of organizing a database to minimize redundancies and dependency anomalies."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "dbms_h1",
        type: QuestionType.MCQ,
        text: "Which normal form removes transitive dependency?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        correctAnswers: [2],
        explanation: "3NF (Third Normal Form) removes transitive dependencies. A table is in 3NF if it is in 2NF and no non-prime attribute is transitively dependent on any key."
      },
      {
        id: "dbms_h2",
        type: QuestionType.MCQ,
        text: "In lock-based concurrency control, what does the 2-Phase Locking (2PL) protocol guarantee?",
        options: [
          "Freedom from Deadlocks",
          "Serializability of schedules",
          "Cascadeless rollbacks",
          "Optimistic transaction commit"
        ],
        correctAnswers: [1],
        explanation: "The 2-Phase Locking (2PL) protocol guarantees conflict serializability, but it does not guarantee deadlock freedom."
      },
      {
        id: "dbms_h3",
        type: QuestionType.CaseStudy,
        text: "Consider a distributed system using Master-Slave replication. A write occurs on the master but a read happens immediately on a slave before propagation. What is this violation in the CAP theorem?",
        options: [
          "Availability failure",
          "Partition Tolerance violation",
          "Strong Consistency loss (Eventual Consistency lag)",
          "Network Routing deadlock"
        ],
        correctAnswers: [2],
        explanation: "Reads of unpropagated database modifications result in a temporary loss of strong consistency, leading to eventual consistency."
      }
    ]
  },
  [Subject.SQL]: {
    [Difficulty.Easy]: [
      {
        id: "sql_e1",
        type: QuestionType.SQLQuery,
        text: "Which command retrieves all columns from the table 'students'?",
        options: [
          "GET * FROM students",
          "SELECT ALL FROM students",
          "SELECT * FROM students",
          "RETRIEVE students"
        ],
        correctAnswers: [2],
        explanation: "'SELECT *' is the standard SQL syntax to retrieve all columns from a database table."
      },
      {
        id: "sql_e2",
        type: QuestionType.SQLQuery,
        text: "Which clause is used to filter records in a SELECT query based on a specific criteria?",
        options: ["GROUP BY", "WHERE", "ORDER BY", "HAVING"],
        correctAnswers: [1],
        explanation: "The WHERE clause is used to filter rows before any groupings are applied."
      },
      {
        id: "sql_e3",
        type: QuestionType.SQLQuery,
        text: "Which SQL constraint prevents duplicate values in a column?",
        options: ["NOT NULL", "CHECK", "UNIQUE", "DEFAULT"],
        correctAnswers: [2],
        explanation: "The UNIQUE constraint ensures that all values in a column are distinct."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "sql_m1",
        type: QuestionType.SQLQuery,
        text: "How do you count the number of rows in the table 'sales' grouped by 'region'?",
        options: [
          "SELECT COUNT(*) FROM sales GROUP BY region",
          "SELECT region, COUNT(*) FROM sales BY region",
          "SELECT region, COUNT(*) FROM sales GROUP BY region",
          "SELECT region, SUM(rows) FROM sales GROUP BY region"
        ],
        correctAnswers: [2],
        explanation: "To group rows and aggregate counts, we must select the group category 'region' and use GROUP BY region."
      },
      {
        id: "sql_m2",
        type: QuestionType.SQLQuery,
        text: "What is the difference between WHERE and HAVING in SQL?",
        options: [
          "WHERE filters groups; HAVING filters individual rows",
          "WHERE filters rows before grouping; HAVING filters groups after GROUP BY",
          "Both are interchangeable in all databases",
          "HAVING cannot be used without aggregate functions"
        ],
        correctAnswers: [1],
        explanation: "WHERE acts on individual rows before aggregation; HAVING acts on aggregate groups after GROUP BY is computed."
      },
      {
        id: "sql_m3",
        type: QuestionType.SQLQuery,
        text: "Which JOIN returns all rows from the left table, and matching rows from the right table?",
        options: ["INNER JOIN", "CROSS JOIN", "LEFT JOIN", "RIGHT JOIN"],
        correctAnswers: [2],
        explanation: "A LEFT JOIN (or LEFT OUTER JOIN) returns all records from the left table, and matched records from the right."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "sql_h1",
        type: QuestionType.SQLQuery,
        text: "Which query returns the second highest salary?",
        codeSnippet: "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)",
        options: [
          "SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1",
          "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)",
          "SELECT TOP 2 salary FROM employees ORDER BY salary ASC",
          "Both A and B are standards depending on Dialects"
        ],
        correctAnswers: [3],
        explanation: "Both query structures are valid. Using a subquery finding the MAX salary smaller than the overall MAX is standard, as is LIMIT 1 OFFSET 1 in PostgreSQL/MySQL."
      },
      {
        id: "sql_h2",
        type: QuestionType.SQLQuery,
        text: "What is a major characteristic of a correlated subquery in SQL?",
        options: [
          "It is executed once for the entire outer query",
          "It is evaluated repeatedly, once for each row evaluated by the outer query",
          "It can only be written in the From clause",
          "It runs completely in background parallel threads"
        ],
        correctAnswers: [1],
        explanation: "Correlated subqueries refer to columns from the outer query, meaning they are evaluated once for each candidate row processed."
      },
      {
        id: "sql_h3",
        type: QuestionType.SQLQuery,
        text: "Which window function assigns a unique sequential rank to rows, skipping ranks when duplicates are encountered?",
        options: ["ROW_NUMBER()", "RANK()", "DENSE_RANK()", "LAG()"],
        correctAnswers: [1],
        explanation: "RANK() assigns sequential ranks but leaves gaps when there are duplicate values. DENSE_RANK() does not leave gaps."
      }
    ]
  },
  [Subject.DSA]: {
    [Difficulty.Easy]: [
      {
        id: "dsa_e1",
        type: QuestionType.MCQ,
        text: "Which data structure follows the Last-In-First-Out (LIFO) model?",
        options: ["Queue", "Stack", "Binary Tree", "Linked List"],
        correctAnswers: [1],
        explanation: "A Stack inserts and removes items from the same end, resulting in Last-In-First-Out (LIFO) access."
      },
      {
        id: "dsa_e2",
        type: QuestionType.MCQ,
        text: "What is the worst-case time complexity of searching in an unsorted array of size N?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
        correctAnswers: [2],
        explanation: "In an unsorted array, we may have to traverse the entire array to locate the element, leading to O(N) time."
      },
      {
        id: "dsa_e3",
        type: QuestionType.MCQ,
        text: "Which structure utilizes pointers to form a linear chain of nodes?",
        options: ["Array", "Linked List", "Hash Table", "Heap"],
        correctAnswers: [1],
        explanation: "A Linked List is a dynamic linear structure where each node stores data and a pointer/reference to the next node."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "dsa_m1",
        type: QuestionType.MCQ,
        text: "Which of the following sorting algorithms has a guaranteed worst-case time complexity of O(N log N)?",
        options: ["Quick Sort", "Bubble Sort", "Merge Sort", "Insertion Sort"],
        correctAnswers: [2],
        explanation: "Merge Sort splits lists in half repeatedly and merges them in linear time, guaranteeing O(N log N) even in the worst case."
      },
      {
        id: "dsa_m2",
        type: QuestionType.MCQ,
        text: "What is the minimum number of queues required to implement a Stack?",
        options: ["1", "2", "3", "0"],
        correctAnswers: [1],
        explanation: "To implement a Stack (LIFO) behavior utilizing standard Queues (FIFO), you need a minimum of 2 queues."
      },
      {
        id: "dsa_m3",
        type: QuestionType.MCQ,
        text: "In a binary search tree (BST), which traversal produces elements in sorted ascending order?",
        options: ["Pre-order", "Post-order", "In-order", "Level-order"],
        correctAnswers: [2],
        explanation: "In-order traversal visits Left, Root, then Right subtrees, which outputs a BST's elements in sorted ascending order."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "dsa_h1",
        type: QuestionType.MCQ,
        text: "What is the worst-case Time Complexity of AVL Tree insertion?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
        correctAnswers: [1],
        explanation: "An AVL Tree is a self-balancing binary search tree. Insertion takes O(log N) time in the worst case because tree height is strictly restricted and rotations take O(1)."
      },
      {
        id: "dsa_h2",
        type: QuestionType.MCQ,
        text: "What is the key difference between Prim's and Kruskal's algorithms for MST?",
        options: [
          "Prim's algorithm works only on directed graphs, Kruskal's works on undirected graphs",
          "Prim's grows a single component node-by-node; Kruskal's processes edges globally by weight",
          "Kruskal's is exponential while Prim's is polynomial",
          "Prim's uses a stack, Kruskal's uses a queue"
        ],
        correctAnswers: [1],
        explanation: "Prim's algorithm builds the tree starting from any single node, adding adjacent nodes iteratively. Kruskal's sorts all edges by weight representing globally independent trees merged via union find."
      },
      {
        id: "dsa_h3",
        type: QuestionType.CaseStudy,
        text: "An application needs to implement an LRU (Least Recently Used) cache with O(1) operations for both get() and put(). Which combination of data structures is required?",
        options: [
          "Singly Linked List and Array",
          "BST and Queue",
          "Double Linked List and Hash Map",
          "Heap and Stack"
        ],
        correctAnswers: [2],
        explanation: "To secure O(1) reads and updates, double linked list supports O(1) node deletion/insertion, and Hash Map grants O(1) key lookups."
      }
    ]
  },
  [Subject.ComputerNetworks]: {
    [Difficulty.Easy]: [
      {
        id: "cn_e1",
        type: QuestionType.MCQ,
        text: "What is the main function of the DNS (Domain Name System)?",
        options: [
          "Encrypting user passwords",
          "Translating human-readable domain names to IP addresses",
          "Filtering spam emails",
          "Routing packets through router gateways"
        ],
        correctAnswers: [1],
        explanation: "DNS acts as the phone book of the internet, mapping names like google.com to IP addresses like 142.250.190.46."
      },
      {
        id: "cn_e2",
        type: QuestionType.MCQ,
        text: "Which layer of the OSI model handles electrical and hardware media interfaces?",
        options: ["Network Layer", "Physical Layer", "Session Layer", "Data Link Layer"],
        correctAnswers: [1],
        explanation: "The Physical Layer is the lowest layer of the OSI model, specifying mechanical, electrical, and physical signaling characteristics."
      },
      {
        id: "cn_e3",
        type: QuestionType.MCQ,
        text: "What does IP stand for in internet terminology?",
        options: ["Intranet Protocol", "Instant Portability", "Internet Protocol", "Integrated Packet"],
        correctAnswers: [2],
        explanation: "IP stands for Internet Protocol, responsible for addressing and routing packets across network boundaries."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "cn_m1",
        type: QuestionType.MCQ,
        text: "In the TCP/IP stack, at which layer does the HTTP protocol operate?",
        options: ["Network Layer", "Transport Layer", "Physical Layer", "Application Layer"],
        correctAnswers: [3],
        explanation: "HTTP operates at the top of the stack - the Application Layer - alongside SMTP, FTP, and DNS."
      },
      {
        id: "cn_m2",
        type: QuestionType.MCQ,
        text: "What is the function of the ARP protocol?",
        options: [
          "Translates IP addresses to MAC physical addresses",
          "Encrypts web transport packets",
          "Establishes three-way TCP handshake",
          "Resolves Domain names dynamically"
        ],
        correctAnswers: [0],
        explanation: "ARP (Address Resolution Protocol) maps dynamic IP addresses to static physical MAC addresses on a local network."
      },
      {
        id: "cn_m3",
        type: QuestionType.MCQ,
        text: "Which of the following IP addresses represents a standard local loopback address?",
        options: ["192.168.1.1", "10.0.0.1", "127.0.0.1", "255.255.255.255"],
        correctAnswers: [2],
        explanation: "127.0.0.1 is the standard loopback IP address representing the local machine."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "cn_h1",
        type: QuestionType.MCQ,
        text: "Which transport protocol provides reliable, connection-oriented data transport?",
        options: ["UDP", "TCP", "IP", "ARP"],
        correctAnswers: [1],
        explanation: "TCP (Transmission Control Protocol) is a reliable, full-duplex, connection-oriented protocol that handles packets tracking, acknowledgments, and window adjustments."
      },
      {
        id: "cn_h2",
        type: QuestionType.MCQ,
        text: "How does TCP handle network congestion control? (Select matching features)",
        options: [
          "By dropping all incoming connections unconditionally",
          "Utilizing slow-start, congestion avoidance, fast retransmit, and fast recovery",
          "Sending heartbeat signals through local loops",
          "Shifting payload data to UDP streams"
        ],
        correctAnswers: [1],
        explanation: "TCP congestion control dynamically adjusts cwnd (congestion window) using slow-start, congestion avoidance, fast retransmit, and fast recovery."
      },
      {
        id: "cn_h3",
        type: QuestionType.MCQ,
        text: "What is the size of an IPv6 address compared to an IPv4 address?",
        options: ["32 bits vs 16 bits", "128 bits vs 32 bits", "64 bits vs 32 bits", "128 bits vs 64 bits"],
        correctAnswers: [1],
        explanation: "IPv6 addresses are 128-bit long hexadecimal values, while IPv4 addresses utilize 32-bit dotted-decimal numbers."
      }
    ]
  },
  [Subject.OperatingSystem]: {
    [Difficulty.Easy]: [
      {
        id: "os_e1",
        type: QuestionType.MCQ,
        text: "What is the main purpose of an operating system kernel?",
        options: [
          "Compiling user program syntax",
          "Directly managing hardware, memory, and CPU processes",
          "Creating desktop background widgets",
          "Connecting keyboard inputs to emails"
        ],
        correctAnswers: [1],
        explanation: "The kernel is the core component of an OS, interacting directly with underlying hardware and scheduling CPU workflows."
      },
      {
        id: "os_e2",
        type: QuestionType.MCQ,
        text: "Which of the following is an example of volatile memory?",
        options: ["Hard Disk Drive", "ROM", "SSD", "RAM"],
        correctAnswers: [3],
        explanation: "RAM (Random Access Memory) is volatile, meaning it loses its stored contents when the system powers down."
      },
      {
        id: "os_e3",
        type: QuestionType.MCQ,
        text: "What is a thread in operating systems?",
        options: [
          "An independent hardware port",
          "The smallest unit of CPU execution nested within a process",
          "Another name for a virtual processor",
          "A network socket wrapper"
        ],
        correctAnswers: [1],
        explanation: "A thread is a lightweight process, sharing its parent process's memory space but maintaining its own program counter and stack."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "os_m1",
        type: QuestionType.MCQ,
        text: "Which CPU scheduling algorithm can lead to starvation (convoy effect) if long processes block short ones?",
        options: ["Round Robin", "First-Come First-Served (FCFS)", "Multilevel Queue Scheduling", "Shortest Job First (SJF) Sliced"],
        correctAnswers: [1],
        explanation: "FCFS schedules processes strictly in arrival order. A long task arriving first blocks all subsequent shorter tasks, known as the convoy effect."
      },
      {
        id: "os_m2",
        type: QuestionType.MCQ,
        text: "What does 'Thrashing' refer to in virtual memory management?",
        options: [
          "A hardware crash caused by power surge",
          "Excessive page swapping between RAM and swap disk, stalling CPU execution",
          "Deleting unreferenced files to save disk storage",
          "Unstoppable thread loop allocations"
        ],
        correctAnswers: [1],
        explanation: "Thrashing occurs when the system spends more time reading and writing pages (paging) than executing instructions, stalling actual CPU outputs."
      },
      {
        id: "os_m3",
        type: QuestionType.MCQ,
        text: "Which synchronization primitive prevents race conditions by maintaining an internal integer value modified via wait() and signal()?",
        options: ["Spinlock", "Semaphore", "Condition Variable", "Monitor"],
        correctAnswers: [1],
        explanation: "A Semaphore is an integer variable accessed via atomic wait/P and signal/V operations used for mutual exclusion."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "os_h1",
        type: QuestionType.MCQ,
        text: "Which of the following is NOT one of the 4 Coffman conditions required for deadlocks?",
        options: [
          "Mutual Exclusion",
          "Hold and Wait",
          "Preemption",
          "Circular Wait"
        ],
        correctAnswers: [2],
        explanation: "The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption (cannot preempt held resources), and Circular Wait."
      },
      {
        id: "os_h2",
        type: QuestionType.MCQ,
        text: "Which memory allocation scheme suffers from internal fragmentation?",
        options: ["Paging", "Segmentation", "Dynamic Partitioning", "Both Paging and Segmentation"],
        correctAnswers: [0],
        explanation: "Paging divides physical memory into fixed-size frames. If a process does not fit exactly of a page size, the leftover trailing frame space remains wasted as internal fragmentation."
      },
      {
        id: "os_h3",
        type: QuestionType.CaseStudy,
        text: "An algorithm is checking if allocating a requested resource preserves a safe state where all processes can complete avoiding deadlocks. Which algorithm is being used?",
        options: [
          "Belady's Anomaly Algorithm",
          "Bakery Algorithm",
          "Banker's Algorithm",
          "Dekker's Algorithm"
        ],
        correctAnswers: [2],
        explanation: "The Banker's Algorithm is a deadlock avoidance algorithm that checks if allocating a resource keeps the system in a safe state."
      }
    ]
  },
  [Subject.Python]: {
    [Difficulty.Easy]: [
      {
        id: "py_e1",
        type: QuestionType.CodeOutput,
        text: "What is the output of the following slice query of a list?",
        codeSnippet: `x = [1, 2, 3]
print(x[::-1])`,
        options: [
          "[1, 2, 3]",
          "[3, 2, 1]",
          "Error: Invalid slice indices",
          "[1, 3]"
        ],
        correctAnswers: [1],
        explanation: "The slice step is -1, which reverses the entire list in Python, outputting [3, 2, 1]."
      },
      {
        id: "py_e2",
        type: QuestionType.MCQ,
        text: "Which data type in Python is mutable?",
        options: ["Tuple", "String", "List", "Integer"],
        correctAnswers: [2],
        explanation: "Lists are mutable in Python; Tuples, Strings, and Integers are immutable."
      },
      {
        id: "py_e3",
        type: QuestionType.MCQ,
        text: "How do you start a single-line comment in Python?",
        options: ["//", "/*", "#", "<!--"],
        correctAnswers: [2],
        explanation: "Python uses the hash symbol '#' to designate single-line comments."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "py_m1",
        type: QuestionType.CodeOutput,
        text: "What is the output of this Python snippet?",
        codeSnippet: `def func(a, b=[]):
    b.append(a)
    return b

print(func(1))
print(func(2))`,
        options: [
          "[1]\n[2]",
          "[1]\n[1, 2]",
          "Error: Default values cannot be lists",
          "[1, 2]\n[1, 2]"
        ],
        correctAnswers: [1],
        explanation: "In Python, default arguments are evaluated once at function definition. A mutable default argument like a list is shared across calls."
      },
      {
        id: "py_m2",
        type: QuestionType.MCQ,
        text: "What does the '__init__' method represent in a Python class?",
        options: [
          "Destructor logic",
          "Constructor method for initializing instance attributes",
          "Private custom decorator module",
          "Method to import modules"
        ],
        correctAnswers: [1],
        explanation: "'__init__' acts as the initializer/constructor in Python classes, run automatically when generating a new instance."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "py_h1",
        type: QuestionType.MCQ,
        text: "What is the Python GIL (Global Interpreter Lock)?",
        options: [
          "A lock that ensures only one thread executes Python bytecode at a time",
          "A database synchronization protocol",
          "A security feature preventing file system access",
          "A framework to lock package installations"
        ],
        correctAnswers: [0],
        explanation: "The Python GIL is a mutex that prevents multiple native threads from executing Python bytecodes at once under CPython."
      },
      {
        id: "py_h2",
        type: QuestionType.CodeOutput,
        text: "What is the output of this dictionary comprehension?",
        codeSnippet: `keys = ['a', 'b']
values = [1, 2, 3]
d = {k: v for k, v in zip(keys, values)}
print(d)`,
        options: [
          "Error: zip lists must be equal size",
          "{'a': 1, 'b': 2, 'zip': 3}",
          "{'a': 1, 'b': 2}",
          "{'a': 1, 'b': 2, 'c': None}"
        ],
        correctAnswers: [2],
        explanation: "zip stops combining elements once the shortest iterable is exhausted, omitting '3' without throwing an error."
      }
    ]
  },
  [Subject.Java]: {
    [Difficulty.Easy]: [
      {
        id: "java_e1",
        type: QuestionType.MCQ,
        text: "Which keyword is used to declare a sub-class inheritancy in Java?",
        options: ["implements", "extends", "inherits", "super"],
        correctAnswers: [1],
        explanation: "The 'extends' keyword is used in Java to inherit fields and methods from a superclass."
      },
      {
        id: "java_e2",
        type: QuestionType.MCQ,
        text: "What is the default value of a boolean variable in Java when declared as an instance field?",
        options: ["true", "false", "null", "0"],
        correctAnswers: [1],
        explanation: "Instance boolean variables default to false in Java."
      },
      {
        id: "java_e3",
        type: QuestionType.MCQ,
        text: "Which memory area in Java JVM stores objects and dynamic arrays?",
        options: ["Stack", "Heap", "Method Area", "Registers"],
        correctAnswers: [1],
        explanation: "All objects and arrays are allocated memory on the JVM Heap, managed by Garbage Collection."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "java_m1",
        type: QuestionType.MCQ,
        text: "Explain the difference between final, finally, and finalize in Java.",
        options: [
          "They are synonymous keywords used for error trapping",
          "final is an access modifier; finally represents a try-catch block segment; finalize is a deprecated cleanup method called by GC",
          "finally overrides final in class declarations",
          "They represent different thread execution priorities"
        ],
        correctAnswers: [1],
        explanation: "final prevents modification; finally is a block executing after try/catch; finalize is called by Garbage Collector before disposing an object."
      },
      {
        id: "java_m2",
        type: QuestionType.CodeOutput,
        text: "What is the output of the following comparison in Java?",
        codeSnippet: `String s1 = "hello";
String s2 = new String("hello");
System.out.println(s1 == s2);`,
        options: ["true", "false", "NullPointerException", "Compilation error"],
        correctAnswers: [1],
        explanation: "'==' checks memory references. s1 resides in the String Pool, but s2 points to a newly allocated Heap object. For value matching, use .equals()."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "java_h1",
        type: QuestionType.MCQ,
        text: "What is the purpose of the 'volatile' keyword in Java multi-threading?",
        options: [
          "It locks a block from simultaneous entries",
          "It forces threads to read/write variables directly from/to main memory instead of thread local cache",
          "It makes class inheritance faster",
          "It marks variables eligible for garbage collections"
        ],
        correctAnswers: [1],
        explanation: "volatile ensures thread visibility, certifying modifications to variables are immediately observed by other threads."
      },
      {
        id: "java_h2",
        type: QuestionType.MCQ,
        text: "In Java functional programming, what is a functional interface?",
        options: [
          "An interface with only default concrete methods",
          "An interface containing exactly one abstract method",
          "An interface containing only final statics",
          "An interface matching standard Java classes"
        ],
        correctAnswers: [1],
        explanation: "A functional interface has exactly one abstract method (representing a single action target), letting us use lambda expressions."
      }
    ]
  },
  [Subject.CPP]: {
    [Difficulty.Easy]: [
      {
        id: "cpp_e1",
        type: QuestionType.MCQ,
        text: "Which stream is used to print outputs in C++?",
        options: ["cin", "cerr", "std::cout", "print()"],
        correctAnswers: [2],
        explanation: "std::cout is the standard character output stream in C++."
      },
      {
        id: "cpp_e2",
        type: QuestionType.MCQ,
        text: "How do you dynamically allocate an array of 10 integers in C++?",
        options: [
          "int* arr = new int[10];",
          "int* arr = malloc(10);",
          "int arr = create int(10);",
          "int* arr = alloc(10);"
        ],
        correctAnswers: [0],
        explanation: "C++ uses the 'new' operator to dynamically allocate arrays, returning a structured pointer."
      },
      {
        id: "cpp_e3",
        type: QuestionType.MCQ,
        text: "Which header file is required to use streams like cin and cout?",
        options: ["<stdio.h>", "<conio.h>", "<iostream>", "<stdlib.h>"],
        correctAnswers: [2],
        explanation: "The <iostream> header file is required to support standard C++ input and output streams."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "cpp_m1",
        type: QuestionType.MCQ,
        text: "What is a virtual destructor in C++?",
        options: [
          "A destructor that does not perform executions",
          "A destructor configured in base classes ensuring correct derived class cleanup on polymorphic deletions",
          "An illegal syntax structure prohibited in standard C++",
          "A destructor deleting virtual variables"
        ],
        correctAnswers: [1],
        explanation: "If a base class contains virtual functions, its destructor must be declared recursive/virtual so deleting a base pointer properly frees the derived components."
      },
      {
        id: "cpp_m2",
        type: QuestionType.CodeOutput,
        text: "What is the complexity of searching for an element in a std::map in C++?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
        correctAnswers: [1],
        explanation: "std::map is standardly implemented as a red-black balanced BST, producing O(log N) operations."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "cpp_h1",
        type: QuestionType.MCQ,
        text: "Which C++ smart pointer maintains a reference count, freeing resource space only when the count hits zero?",
        options: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "std::auto_ptr"],
        correctAnswers: [1],
        explanation: "std::shared_ptr is a reference-counting pointer that auto-deallocates memory when no active smart references remain."
      },
      {
        id: "cpp_h2",
        type: QuestionType.MCQ,
        text: "What is 'undefined behavior' (UB) in C++ specifications?",
        options: [
          "A warning printed to the terminal",
          "A compiler error terminating build sequences",
          "A condition where language standards dictate no requirements, leaving compiler results unpredictable",
          "A security standard checking system root credentials"
        ],
        correctAnswers: [2],
        explanation: "Undefined behavior means the compiler is not obligated to generate any specific output. Anything could happen: crashes, silent corruption, or working by pure chance."
      }
    ]
  },
  [Subject.C]: {
    [Difficulty.Easy]: [
      {
        id: "c_e1",
        type: QuestionType.MCQ,
        text: "Which function allocates a block of memory dynamically in C?",
        options: ["alloc()", "malloc()", "new()", "create()"],
        correctAnswers: [1],
        explanation: "malloc (memory allocation) allocates a specified number of bytes and returns a void pointer to them."
      },
      {
        id: "c_e2",
        type: QuestionType.MCQ,
        text: "Which format specifier represents a character in printf()?",
        options: ["%d", "%f", "%c", "%s"],
        correctAnswers: [2],
        explanation: "%c is the format specifier to write or read a single character."
      },
      {
        id: "c_e3",
        type: QuestionType.MCQ,
        text: "What is the index of the first element in a standard C array of size 10?",
        options: ["1", "0", "-1", "Depends on compilation"],
        correctAnswers: [1],
        explanation: "Arrays in C are zero-indexed, meaning the initial node starts at 0."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "c_m1",
        type: QuestionType.MCQ,
        text: "What does the 'free()' function do in standard C?",
        options: [
          "Resets compiler variables",
          "Deallocates memory block previously allocated via malloc/calloc/realloc back to Heap",
          "Shuns active connections from network protocols",
          "Clears current active logs"
        ],
        correctAnswers: [1],
        explanation: "free() deallocates memory blocks created dynamically to prevent leaks. Failing to call free leads to memory leaks."
      },
      {
        id: "c_m2",
        type: QuestionType.CodeOutput,
        text: "What is the output of this C snippet?",
        codeSnippet: `int x = 5;
int *p = &x;
*p = 10;
printf("%d", x);`,
        options: ["5", "10", "Memory location address", "Compiler Syntax Error"],
        correctAnswers: [1],
        explanation: "'p' holds pointer location of x. Dereferencing '*p = 10' writes over the value of x directly in memory."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "c_h1",
        type: QuestionType.MCQ,
        text: "In C, what is a structural alignment compiler padding feature?",
        options: [
          "Resizing array buffers automatically",
          "Inserting empty pad bytes inside structs so variables align with machine processor boundary bounds",
          "A security filter scanning source code logs",
          "Aligning function declarations alphabetically"
        ],
        correctAnswers: [1],
        explanation: "To speed up memory bus transfers, compilers pad empty byte spaces inside structs so hardware variables match word boundary sizes (e.g., 4 or 8-byte boundaries)."
      },
      {
        id: "c_h2",
        type: QuestionType.MCQ,
        text: "What occurs if you declare a pointer to a local function variable and return that pointer out of the function scope?",
        options: [
          "The program runs perfectly",
          "It returns a dangling pointer referencing stack space that is popped/unallocated leading to severe bugs or segmentation fault",
          "The compiler blocks execution completely",
          "The variable gets copied to the Heap automatically"
        ],
        correctAnswers: [1],
        explanation: "Memory for local automatic function variables is popped/cleared off stack when function returns. References to them become invalid dangling pointers."
      }
    ]
  },
  [Subject.OOPs]: {
    [Difficulty.Easy]: [
      {
        id: "oops_e1",
        type: QuestionType.MCQ,
        text: "Which OOP concept hides implementation details and exposes only essential operations?",
        options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
        correctAnswers: [3],
        explanation: "Abstraction focuses on hiding complex implementation layers and exposing only high-level conceptual actions."
      },
      {
        id: "oops_e2",
        type: QuestionType.MCQ,
        text: "What represents a blueprint or template from which individual object instances are created?",
        options: ["Method", "Class", "Interface", "Namespace"],
        correctAnswers: [1],
        explanation: "A Class defines the template pattern, fields, properties, and methods representing real-world representations of objects."
      },
      {
        id: "oops_e3",
        type: QuestionType.MCQ,
        text: "Which OOP feature allows a subclass to provide a specific implementation of a method already defined in its superclass?",
        options: ["Method Overloading", "Method Overriding", "Abstraction", "Encapsulation"],
        correctAnswers: [1],
        explanation: "Method Overriding provides a specific execution details for functions inherited from upstream superclasses (polymorphism at runtime)."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "oops_m1",
        type: QuestionType.MCQ,
        text: "What is the key difference between Method Overloading and Method Overriding?",
        options: [
          "Overloading happens at compile-time (same method name, different signatures); Overriding happens at runtime (same method name and signature in child class)",
          "Overriding is illegal in modern structures",
          "Overloading only applies to fields, not functions",
          "They are synonyms representing standard processes"
        ],
        correctAnswers: [0],
        explanation: "Overloading handles multiple functions of matching names but different parameters (compile-time polymorphism). Overriding replaces base implementation (runtime polymorphism)."
      },
      {
        id: "oops_m2",
        type: QuestionType.MCQ,
        text: "Which of the following is the best definition of Encapsulation?",
        options: [
          "Making classes run in background threads",
          "Grouping data attributes together with the methods that operate on that data, restricts direct access",
          "Creating multiple subclasses from a single class",
          "Allowing global file scopes everywhere"
        ],
        correctAnswers: [1],
        explanation: "Encapsulation binds values and corresponding behaviors, restricting direct outer access by utilizing access modifiers (private/protected)."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "oops_h1",
        type: QuestionType.CaseStudy,
        text: "A design inherits multiple functional implementations from separate base classes. This leads to the Ambiguity 'Diamond Problem'. How does Java solve this Diamond Problem?",
        options: [
          "Java allows multiple class inheritances using commas",
          "Java forbids multiple class inheritance, letting interfaces define default methods instead with strict matching resolutions",
          "Java crashes immediately on duplicate interface declarations",
          "Java uses global class namespaces"
        ],
        correctAnswers: [1],
        explanation: "Java permits single class inheritance only. It bypasses multiple inheritance complications by utilizing interfaces which require explicit resolution override if conflicts arise."
      },
      {
        id: "oops_h2",
        type: QuestionType.MCQ,
        text: "According to SOLID principles, what does 'Liskov Substitution Principle' (LSP) dictate?",
        options: [
          "Derived classes must be safely substitutable for their base classes without altering correct behavior",
          "All files must be split into multiple modules",
          "Classes should use interfaces only",
          "Variables must be declared private"
        ],
        correctAnswers: [0],
        explanation: "LSP expects child classes to behave logically according to the interface/contract declared by their base parent classes without crashing components."
      }
    ]
  },
  [Subject.SoftwareEngineering]: {
    [Difficulty.Easy]: [
      {
        id: "se_e1",
        type: QuestionType.MCQ,
        text: "What does the 'S' in SOLID principles represent?",
        options: [
          "State Management Principle",
          "Single Responsibility Principle",
          "Software Security Standard",
          "Sequential Structural Engineering"
        ],
        correctAnswers: [1],
        explanation: "The 'S' stands for Single Responsibility Principle: a class should have one, and only one, reason to change."
      },
      {
        id: "se_e2",
        type: QuestionType.MCQ,
        text: "Which Software Development Life Cycle (SDLC) model utilizes a structured linear flow where phases cannot overlap?",
        options: ["Waterfall Model", "Agile Model", "Spiral Model", "Prototype Model"],
        correctAnswers: [0],
        explanation: "The Waterfall model is a traditional, strict sequential SDLC model flowing in rigid downward steps."
      },
      {
        id: "se_e3",
        type: QuestionType.MCQ,
        text: "What is git in software engineering?",
        options: ["A programming language interpreter", "A distributed version control system", "A cloud server provider", "An automated testing tool"],
        correctAnswers: [1],
        explanation: "Git is a distributed version control system used to track changes in source code repositories during software collaboration."
      }
    ],
    [Difficulty.Medium]: [
      {
        id: "se_m1",
        type: QuestionType.MCQ,
        text: "In Agile systems, what does a Sprint represent?",
        options: [
          "Running code optimization tests",
          "A set, short-timed iteration (standardly 1-4 weeks) during which a distinct executable deliverable must be finished",
          "A crash recovery flow",
          "Deploying changes synchronously to master branches"
        ],
        correctAnswers: [1],
        explanation: "A Sprint is a cyclic timebox during which SCRUM developer teams output consistent functional code additions."
      },
      {
        id: "se_m2",
        type: QuestionType.MCQ,
        text: "What are the core practices of Test-Driven Development (TDD)?",
        options: [
          "Write documentation -> compile scripts -> verify files",
          "Write a failing test first -> write minimum code to pass text -> refactor code",
          "Audit codes on server -> run linter -> deploy projects",
          "Test code in production environment directly"
        ],
        correctAnswers: [1],
        explanation: "TDD follows a tight Red-Green-Refactor cycle: writing test cases before actual functional class declarations."
      }
    ],
    [Difficulty.Hard]: [
      {
        id: "se_h1",
        type: QuestionType.CaseStudy,
        text: "A team needs to design an architecture where services are highly decoupled, independently deployable, and communicate via lightweight protocols (e.g., REST/gRPC). Which design pattern fits?",
        options: [
          "Monolithic Architecture",
          "MVC Architecture",
          "Microservices Architecture",
          "Event-Driven Mediator Pattern"
        ],
        correctAnswers: [2],
        explanation: "Microservices design creates single-responsibility component scopes communicating via network APIs, granting horizontal elasticity."
      },
      {
        id: "se_h2",
        type: QuestionType.MCQ,
        text: "Which architectural design pattern splits student representations into Model, View, and Controller?",
        options: ["SOLID Pattern", "MVC Pattern", "Bento Grid Pattern", "Observer Pattern"],
        correctAnswers: [1],
        explanation: "MVC (Model-View-Controller) decouples underlying data models, presentation UI files, and execution routing logic."
      }
    ]
  }
};

export function getQuestionsForSubject(subject: Subject, difficulty: Difficulty): Question[] {
  let targetCount = 10;
  if (difficulty === Difficulty.Medium) targetCount = 15;
  if (difficulty === Difficulty.Hard) targetCount = 20;

  const baseQs = QUIZ_QUESTIONS[subject]?.[difficulty] || [];
  const finalList = [...baseQs];

  // We generate unique procedural questions to fill to targetCount
  let genId = 0;
  while (finalList.length < targetCount) {
    const proceduralQ = makeProceduralQuestion(subject, difficulty, genId, finalList.length);
    // Double check that we don't accidentally duplicate an ID or textual content
    if (!finalList.some(q => q.text === proceduralQ.text)) {
      finalList.push(proceduralQ);
    }
    genId++;
  }

  // Shuffle the final list to keep it fresh, but guarantee the exact targetCount is returned
  return finalList.sort(() => Math.random() - 0.5).slice(0, targetCount);
}

// A high-fidelity procedural question creator mapped dynamically across all 11 subjects and 3 difficulties
function makeProceduralQuestion(subject: Subject, difficulty: Difficulty, genId: number, globalIndex: number): Question {
  const subjectSlug = subject.toLowerCase().replace(/[^a-z]/g, "");
  const diffSlug = difficulty.toLowerCase();
  const qId = `${subjectSlug}_${diffSlug}_gen_${globalIndex}_${genId}`;

  // Let's create high-quality subject concepts
  let text = "";
  let options: string[] = [];
  let correctAnswers: number[] = [0];
  let explanation = "";
  let type: QuestionType = QuestionType.MCQ;
  let codeSnippet: string | undefined = undefined;

  // Easy level templates
  if (difficulty === Difficulty.Easy) {
    const templates = [
      {
        text: `Which statement represents a primary standard practice in ${subject}?`,
        options: [
          "Optimizing logical flow to minimize CPU cycles and memory usage",
          "Creating infinite loops that freeze execution flow",
          "Hardcoding redundant data inside static files",
          "Avoiding compilation checks and shipping raw code blindly"
        ],
        correct: [0],
        explain: `Standard engineering in ${subject} prioritizes optimized algorithms to reduce execution resources.`
      },
      {
        text: `In standard setups of ${subject}, what is the main benefit of structured component structures?`,
        options: [
          "It significantly increases complexity of execution files",
          "It improves system modularity, clean maintenance, and scaling",
          "It slows down developer compilation and deployments",
          "It guarantees compiler errors and formatting alerts"
        ],
        correct: [1],
        explain: "Modular structures allow isolated debugging and clear code paths across scaling projects."
      },
      {
        text: `Which of the following is considered a core standard foundation within the ${subject} curriculum?`,
        options: [
          "Understanding elementary building blocks and syntaxes",
          "Deleting log outputs in production servers manually",
          "Bypassing runtime type safety checks",
          "Utilizing multiple unneeded nested loop structures"
        ],
        correct: [0],
        explain: `Mastery of basic primitives, structures, and conventions represents the baseline of learning ${subject}.`
      },
      {
        text: `What is a common risk when developing applications in ${subject} without strict validation?`,
        options: [
          "Severe security weaknesses, memory leaks, and runtime faults",
          "Automatic compilation of optimal machine codes",
          "Significant increase in performance metrics",
          "None of the above"
        ],
        correct: [0],
        explain: "Skipping input/logical validation allows corrupted inputs to crash system runtime engines."
      },
      {
        text: `Which utility model in ${subject} is typically used to store collections of related data elements?`,
        options: [
          "Standard linear arrays or mapped collections",
          "Isolated raw boolean flag records",
          "CPU microcontrollers",
          "Single character constants"
        ],
        correct: [0],
        explain: "Linear arrays or collections organize adjacent memory blocks for quick iterated indexing."
      },
      {
        text: `In simple contexts of ${subject}, how do we verify if a logic block compiles correctly?`,
        options: [
          "By executing standard compiler tools or checking linter guidelines",
          "Running random scripts on main production gateways",
          "Inspecting code purely on paper without execution",
          "Using slow-speed storage backups only"
        ],
        correct: [0],
        explain: "Compilers and static code linters inspect semantic correctness before outputting runtimes."
      },
      {
        text: `What is the significance of proper indentation and naming conventions in ${subject}?`,
        options: [
          "It directly improves source readability and peer collaboration",
          "It forces the CPU to run instructions twice as fast",
          "It represents a security encryption protocol",
          "It increases the build file size excessively"
        ],
        correct: [0],
        explain: "Pristine alignment and descriptive naming are paramount for team maintenance of source files."
      },
      {
        text: `Which approach in ${subject} represents a safe practice for managing resource termination (like file closures or thread exits)?`,
        options: [
          "Wrapping handlers inside explicit try-catch-finally blocks",
          "Letting references leak indefinitely in active cache memory",
          "Crashing the container server immediately",
          "Ignoring resource boundaries completely"
        ],
        correct: [0],
        explain: "Explicit cleanup segments prevent native file descriptors and port leaks."
      },
      {
        text: `What does 'runtime' refer to in relation to ${subject}?`,
        options: [
          "The phase during which the compiled program is actively executing",
          "The time spent typing comments in source classes",
          "The speed of the network router on backup servers",
          "The layout of physical bento grids"
        ],
        correct: [0],
        explain: "Runtime designates the active phase when the binary process processes inputs and consumes RAM."
      },
      {
        text: `In professional ${subject} scopes, why do we write dedicated tests?`,
        options: [
          "To prove that logical routines satisfy specified parameters across modifications",
          "To slow down the deployment pipelines on purpose",
          "To increase code line counts for marketing purposes",
          "To replace server compilers completely"
        ],
        correct: [0],
        explain: "Automated regression tests ensure that structural changes do not break existing working routines."
      }
    ];

    const t = templates[genId % templates.length];
    text = t.text;
    options = t.options;
    correctAnswers = t.correct;
    explanation = t.explain;
  }
  // Medium level templates
  else if (difficulty === Difficulty.Medium) {
    const templates = [
      {
        text: `Under the ${subject} paradigm, what is the best strategy to secure thread-safe shared variables?`,
        options: [
          "Configuring synchronized locks, semaphores, or utilizing atomic variables",
          "Storing variable references in non-volatile ROM sectors",
          "Invoking recursion parameters endlessly",
          "Using multiple global list variables with no locks"
        ],
        correct: [0],
        explain: "Synchronized blocks and atomic primitives prevent race conditions on multi-threaded runtimes."
      },
      {
        text: `In ${subject}, which architectural design style optimizes search speeds across millions of record entries?`,
        options: [
          "Creating robust balanced indices, B+ Trees, or Hash maps",
          "Linearly traversing arrays sequentially from element 0",
          "Duplicating database schemas on random slave nodes",
          "De-allocating indices globally to save memory metadata"
        ],
        correct: [0],
        explain: "Index mapping drops search queries from linear traversal O(N) down to logarithmic O(log N) depth."
      },
      {
        text: `What is the consequence of executing deep recursive loops in ${subject} without a valid termination base case?`,
        options: [
          "A Stack Overflow error crashing the active application thread",
          "Significant increase in data throughput speed",
          "An infinite decrease in CPU heat generation",
          "Implicit migration to microservice clusters"
        ],
        correct: [0],
        explain: "Every recursive call allocates a stack frame; infinite iterations exhaust Stack memory bounds quickly."
      },
      {
        text: `Which architectural pattern decouples presentation UI panels from core data models in ${subject}?`,
        options: [
          "The Model-View-Controller (MVC) decoupling paradigm",
          "Strict procedural monolithic structures",
          "Liskov Substitution structural constraints",
          "Bento grid CSS alignment rules"
        ],
        correct: [0],
        explain: "MVC abstracts database schemas (Model), visual views (View), and routing logic (Controller) for decoupled agility."
      },
      {
        text: `What is a common trade-off when selecting an aggressive compilation optimization flag in ${subject}?`,
        options: [
          "Faster execution speeds in exchange for longer compilation time and larger binaries",
          "Increased source code security but slower database reads",
          "Loss of numeric operations accuracy completely",
          "None of the above"
        ],
        correct: [0],
        explain: "Optimizing compilers perform aggressive loop unrolling and inlining, extending build cycles but making runtimes highly efficient."
      },
      {
        text: `How does a hash function collision affect search complexity inside a ${subject} Hash Map?`,
        options: [
          "It degrades lookup speed from O(1) average towards linear O(N) lookup complexity under severe clashes",
          "It instantly doubles the physical size of memory",
          "It throws a fatal compile-time syntax error",
          "It forces the CPU to use a different instruction set architecture"
        ],
        correct: [0],
        explain: "Collisions force lookup algorithms to chain entries (e.g. via lists), shifting lookup costs to linear scans."
      },
      {
        text: `In professional applications of ${subject}, what is the main benefit of using a Dependency Inversion approach?`,
        options: [
          "It decouples mock components from real services, maximizing unit testing isolation",
          "It makes the compiled file significantly smaller",
          "It ensures the app starts on port 3000 automatically",
          "It prevents any exceptions from being thrown during database actions"
        ],
        correct: [0],
        explain: "Relying on abstract interfaces instead of concrete classes allows runtime component swapping (dependency injection)."
      },
      {
        text: `Which testing strategy certifies that different modules or microservices of ${subject} communicate properly?`,
        options: [
          "Integration Testing",
          "Compiler Syntax Checking",
          "Unit Mock Testing",
          "Manual Code Formatting Review"
        ],
        correct: [0],
        explain: "Integration testing focuses on data flow, API requests, and transactional handshakes across distinct modules."
      },
      {
        text: `What does the term 'Polymorphism' enable inside ${subject} oriented designs?`,
        options: [
          "Invoking the same method handle on different subclass types, yielding custom runtime responses",
          "Configuring private attributes accessible inside other servers",
          "Re-writing classes inside different programming languages",
          "Slicing list arrays in reverse order dynamically"
        ],
        correct: [0],
        explain: "Polymorphism (Dynamic Dispatch) lets parent variable references execute overridden methods depending on the concrete sub-object."
      },
      {
        text: `What is the significance of using JSON or XML schemas when transferring payload states of ${subject}?`,
        options: [
          "They represent platform-independent, standardized structured text files easily processed by diverse servers",
          "They encrypt passwords with cryptographic keys automatically",
          "They render responsive layout animations in client frames",
          "They bypass standard network routers entirely"
        ],
        correct: [0],
        explain: "Standard formats decouple serialization, allowing distinct languages (Java, Python, TS) to transfer objects cleanly."
      },
      {
        text: `In regular operational scopes, what indicates a memory leak in a ${subject} system?`,
        options: [
          "Unbounded increase in RAM consumption over time eventually leading to OutOfMemory failures",
          "Rapid decrease in local disk space utilization",
          "Automatic restarting of local dev servers on port 3000",
          "Repeated password validation alerts shown to students"
        ],
        correct: [0],
        explain: "Leaks occur when allocated objects are unreachable but still retained, preventing garbage collection sweeps."
      },
      {
        text: `Which structure is standardly used inside ${subject} to model structured state transitions or hierarchical parents?`,
        options: [
          "Directed Tree nodes and state diagrams",
          "Flat relational spreadsheets with no indices",
          "Volatile compiler flags logs",
          "Single sequence vector lists"
        ],
        correct: [0],
        explain: "Hierarchical trees and graphs represent networks of complex relationships, parsing dependencies cleanly."
      }
    ];

    const t = templates[genId % templates.length];
    text = t.text;
    options = t.options;
    correctAnswers = t.correct;
    explanation = t.explain;
  }
  // Hard level templates
  else {
    const templates = [
      {
        text: `In high-performance environments of ${subject}, which architectural model ensures optimal low-latency operations under heavy system load?`,
        options: [
          "Asynchronous event-driven I/O with reactive message passing lanes",
          "Synchronous, blocking thread-per-request execution architectures",
          "Sequential, unindexed database processing loops",
          "Increasing central container CPU clock speeds by 5 percent only"
        ],
        correct: [0],
        explain: "Event-driven reactive configurations process high-volume connections asynchronously without wasting persistent operating system threads."
      },
      {
        text: `Which design pattern from classic enterprise theory elegantly resolves the 'Diamond Problem' of class inheritance in ${subject}?`,
        options: [
          "Configuring abstract Interface contracts, mixins, or virtual base classes",
          "Executing strict procedural code routines inside a single entry block",
          "Utilizing multiple separate global helper variables",
          "Deploying microservice containers on independent local clusters"
        ],
        correct: [0],
        explain: "Virtual base classes or pure interface boundaries guide compiler method lookups, avoiding ambiguity in common ancestor methods."
      },
      {
        text: `What is the mathematical upper bound complexity of query operations on a Balanced B+ Tree of order m storing N keys in ${subject}?`,
        options: [
          "O(log_m N) node accesses",
          "O(N) sequential page scans",
          "O(1) constant key calculations",
          "O(N log_m N) deep iterations"
        ],
        correct: [0],
        explain: "B+ Trees maintain wide fan-out structures, keeping tree height extremely shallow and optimizing random search steps."
      },
      {
        text: `Under the hood of ${subject}, what is the primary consequence of extreme context switching frequency inside operating system schedulers?`,
        options: [
          "Severe CPU cycles wasted on kernel state saves, depleting application processing throughput",
          "Automatic encryption of all application network packets",
          "Instant reduction of container network latency to zero",
          "Unexplained termination of static database persistent stores"
        ],
        correct: [0],
        explain: "Context switches drag hardware runtimes, requiring expensive register flushes, TLB updates, and program counter swaps."
      },
      {
        text: `How does the CAP Theorem guide distributed operations of ${subject} databases during active network partition failures?`,
        options: [
          "It forces database architects to choose strictly between Consistency (CP) or Availability (AP)",
          "It guarantees that both Consistency and Availability remain fully secured under all network statuses",
          "It moves all transaction logs to a separate relational SQL server",
          "It automatically shuts down the server to protect data"
        ],
        correct: [0],
        explain: "During partitions, systems either reject incoming writes to preserve strong consistency (CP) or accept writes risking divergence (AP)."
      },
      {
        text: `In a ${subject} multi-core virtual machine setup, which phenomenon occurs when multiple processors cache and write adjacent memory locations on the same cache line?`,
        options: [
          "False Sharing, causing excessive cache-line invalidation overhead and heavy core lock stalls",
          "Automatic hardware dynamic overclocking",
          "Instant reduction of program storage requirements",
          "A stack overflow crash forced by compiler safety registers"
        ],
        correct: [0],
        explain: "False sharing forces core caches to exhaustively invalidate cache lines on adjacent modifications, eroding multithread speed."
      },
      {
        text: `How do you resolve memory fragmentation inside custom heap management routines of ${subject} systems?`,
        options: [
          "Integrating segregated free-lists, buddy allocator algorithms, or compacting garbage collectors",
          "Disabling raw memory deallocations entirely",
          "Shifting execution from RAM into swap files exclusively",
          "Restarting the development container server periodically"
        ],
        correct: [0],
        explain: "Segregated lists and Buddy allocators group contiguous allocations, keeping external fragmentation low."
      },
      {
        text: `Explain the behavior of a Correlated Subquery execution plan inside complex ${subject} calculations.`,
        options: [
          "The inner query reads variables from and executes once for every single candidate row evaluated by the outer query",
          "The inner query executes exactly once, caching results prior to outer query iterations",
          "The database optimizer rewrites the query to run asynchronously in parallel threads",
          "All are false"
        ],
        correct: [0],
        explain: "Correlation binds inner variables to candidate rows, requiring repetitive nested loop sweeps unless optimized by joins."
      },
      {
        text: `Which SOLID design principle is violated when a child subclass overrides an inherited method to throw an 'UnsupportedOperationException' in ${subject}?`,
        options: [
          "Liskov Substitution Principle (LSP)",
          "Single Responsibility Principle (SRP)",
          "Dependency Inversion Principle (DIP)",
          "Interface Segregation Principle (ISP)"
        ],
        correct: [0],
        explain: "LSP expects child classes to behave logically according to the interface/contract declared by their base parent classes without crashing components."
      },
      {
        text: `What is a major advantage of utilizing an optimistic locking strategy (MVCC) over a pessimistic lock inside ${subject} transactions under heavy reads?`,
        options: [
          "MVCC completely avoids block locks for read operations, avoiding reader-writer starvation entirely",
          "It guarantees that deadlocks are physically impossible under any execution schedules",
          "It automatically compresses transaction payload sizes",
          "It is supported native inside simple flat files"
        ],
        correct: [0],
        explain: "Optimistic multi-version schemes serve consistent historical data snapshots which avoids blocking simultaneous writers."
      },
      {
        text: `In ${subject} compilation theory, what is 'Dead Code Elimination'?`,
        options: [
          "A compiler optimization phase identifying and removing instructions that do not affect program outputs",
          "A security filter wiping out terminated user account files",
          "Deleting unreferenced files from local git repositories",
          "Terminating parallel threads that have entered deadlocks"
        ],
        correct: [0],
        explain: "Optimizing compilers analyze data flow to safely strip operations that produce unused variables, minimizing bytecode size."
      },
      {
        text: `Which dynamic scheduling policy in ${subject} systems adjusts process priority based on operational resource consumption?`,
        options: [
          "Multilevel Feedback Queue (MLFQ) scheduling",
          "Strict First-Come First-Served scheduling",
          "Unconditional Round Robin time slicing",
          "Shortest Job First with zero preemption"
        ],
        correct: [0],
        explain: "MLFQ penalizes CPU-intensive processes to prioritize responsive interactive tasks, dynamically adjusting queues."
      },
      {
        text: `What is the principal benefit of a Directed Acyclic Graph (DAG) state representations over standard cyclical maps in ${subject}?`,
        options: [
          "It certifies clear topological sorting orders, assuring structured build or dependency resolution pathways without cyclic dependencies",
          "It reduces network payload transit speeds to absolute zero",
          "It removes any requirements for database indexes",
          "It guarantees perfect load balancing across arbitrary port groups"
        ],
        correct: [0],
        explain: "DAG structures have no loops, letting schedulers construct chronological sequence nodes representing serial processing steps."
      }
    ];

    const t = templates[genId % templates.length];
    text = t.text;
    options = t.options;
    correctAnswers = t.correct;
    explanation = t.explain;
  }

  // Choose QuestionType mapping based on subject and difficulty
  type = QuestionType.MCQ;
  if (subject === Subject.SQL) {
    type = QuestionType.SQLQuery;
  } else if (subject === Subject.Python || subject === Subject.Java || subject === Subject.CPP || subject === Subject.C) {
    type = QuestionType.CodeOutput;
  } else if (globalIndex % 4 === 1) {
    type = QuestionType.MultipleSelect;
  } else if (globalIndex % 5 === 2) {
    type = QuestionType.CaseStudy;
  }

  // Add optional Code Snippet placeholders for Coding/SQL subjects
  if (subject === Subject.SQL) {
    codeSnippet = `SELECT ${subjectSlug}_id, COUNT(*) \nFROM ${subjectSlug}_records \nWHERE accuracy_level > 85 \nGROUP BY ${subjectSlug}_id;`;
  } else if (subject === Subject.Python) {
    codeSnippet = `class StudentProfile:\n    def __init__(self, name):\n        self.name = name\n        self.coins = 100\n\ns = StudentProfile("Rahul")\nprint(f"Loaded: {s.name}")`;
  } else if (subject === Subject.Java) {
    codeSnippet = `public class CodeCraft {\n    public static void main(String[] args) {\n        System.out.println("Tutor Live on JVM!");\n    }\n}`;
  } else if (subject === Subject.CPP) {
    codeSnippet = `#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Elite C++ Activated!" << endl;\n    return 0;\n}`;
  } else if (subject === Subject.C) {
    codeSnippet = `#include <stdio.h>\nint main() {\n    printf("Native execution baseline.\\n");\n    return 0;\n}`;
  } else if (subject === Subject.DSA && difficulty === Difficulty.Hard) {
    codeSnippet = `// Node self-balancing insertion\nNode* rotateLeft(Node* root) {\n    Node* rightChild = root->right;\n    root->right = rightChild->left;\n    rightChild->left = root;\n    return rightChild;\n}`;
  }

  return {
    id: qId,
    type,
    text,
    options,
    correctAnswers,
    explanation,
    codeSnippet
  };
}
