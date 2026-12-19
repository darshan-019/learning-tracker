/**
 * Seed roadmap for the 365-day Data Analytics -> AI Engineering plan.
 * Modules are numbered by week, with practical topics inside each week.
 */
export interface SeedSubject {
  id: string;
  name: string;
  category: string;
  description: string;
  baseTools: string[];
  track: 'main' | 'parallel';
  hoursPerTopic: number;
  modules: [string, string[]][];
  checklists?: Record<string, string[]>;
}

export const SEED_SUBJECTS: SeedSubject[] = [
  {
    id: 'data-analytics', name: 'Data Analytics', category: 'Analytics', track: 'main', hoursPerTopic: 3,
    description: 'Clean, explore, analyse and communicate insights from real-world datasets.',
    baseTools: ['python', 'pandas', 'numpy'],
    modules: [
      ['Week 1 — Data Cleaning', ['Understand datasets, structures and data types', 'Identify data quality, integrity, duplicates and outliers', 'Clean strings, dates and inconsistent values', 'Handle missing values and build preprocessing pipelines', 'Assignment: Clean a messy sales dataset']],
      ['Week 2 — Exploratory Data Analysis', ['Introduction to EDA', 'Univariate and bivariate analysis', 'Multivariate, distribution and correlation analysis', 'Descriptive summaries, skewness and cross-tabulation', 'Assignment: Complete EDA on a customer dataset']],
      ['Week 3 — Data Analysis', ['Data collection, extraction and integration', 'Filtering, sorting and aggregation', 'Time-series, trend and cohort analysis', 'KPI, revenue, profit, retention and churn analysis', 'Customer segmentation and business recommendations']],
      ['Week 4 — SQL for Data Analysis', ['Advanced SELECT, WHERE, HAVING and grouping', 'JOIN types, subqueries and CTEs', 'Window functions, ranking and lead/lag', 'Views, procedures, triggers and indexing', 'Project: Sales database and employee performance analysis']],
      ['Week 5 — Data Analytics Projects', ['E-commerce sales analysis', 'Customer churn analysis', 'HR employee analysis', 'Financial sales analysis', 'Present findings and business recommendations']],
    ],
  },
  {
    id: 'excel-power-bi', name: 'Excel and Power BI', category: 'Analytics', track: 'main', hoursPerTopic: 3,
    description: 'Build spreadsheet analysis and interactive business intelligence dashboards.',
    baseTools: ['excel', 'powerbi'],
    modules: [
      ['Week 6 — Microsoft Excel Fundamentals', ['Workbook, worksheet, cells and formatting', 'Sort, filter and remove duplicates', 'Text, date and logical functions', 'Tables, named ranges and data validation', 'Assignment: Monthly expense tracker']],
      ['Week 7 — Advanced Excel', ['SUMIF, COUNTIF and conditional formulas', 'XLOOKUP, INDEX, MATCH and IFERROR', 'Power Query and what-if analysis', 'PivotTables, PivotCharts, slicers and timelines', 'Project: Interactive Excel sales dashboard']],
      ['Week 8 — Power BI Fundamentals', ['Power BI Desktop and data imports', 'Power Query profiling and cleaning', 'Append and merge queries', 'Basic star-schema data modelling', 'Build reports with charts, cards and tables']],
      ['Week 9 — Advanced Power BI', ['Relationships, cardinality and date tables', 'DAX measures and CALCULATE', 'Context transition, ALL and time intelligence', 'Drill-through, bookmarks and report publishing', 'Projects: Sales, HR and financial dashboards']],
    ],
  },
  {
    id: 'math-stats', name: 'Mathematics and Statistics', category: 'Foundations', track: 'main', hoursPerTopic: 3,
    description: 'Algebra, calculus, linear algebra, probability and statistical inference for machine learning.',
    baseTools: ['numpy', 'scipy', 'statsmodels'],
    modules: [
      ['Week 10 — Basic Mathematics', ['Algebra, functions and graphs', 'Exponents and logarithms', 'Summation notation and basic calculus', 'Functions of several variables', 'Apply mathematics to numerical datasets']],
      ['Week 11 — Linear Algebra', ['Vectors and vector operations', 'Matrices and matrix multiplication', 'Inverse, determinant and rank', 'Eigenvalues and eigenvectors', 'Orthogonality and principal component intuition']],
      ['Week 12 — Calculus', ['Limits and derivatives', 'Partial derivatives', 'Gradient and Jacobian', 'Chain rule and multivariable calculus', 'Gradient descent intuition']],
      ['Week 13 — Probability', ['Probability rules and counting', 'Conditional probability', 'Bayes theorem', 'Discrete and continuous distributions', 'Expected value and variance']],
      ['Week 14 — Statistics', ['Mean, median, variance and percentiles', 'Sampling distributions and central limit theorem', 'Confidence intervals', 'Hypothesis testing, p-values and errors', 'Correlation, regression and A/B testing']],
    ],
  },
  {
    id: 'machine-learning', name: 'Machine Learning', category: 'AI / ML', track: 'main', hoursPerTopic: 3,
    description: 'Build, evaluate and deploy classical machine learning systems.',
    baseTools: ['sklearn', 'xgboost', 'shap'],
    modules: [
      ['Week 15 — ML Fundamentals', ['Types of machine learning', 'ML workflow and problem framing', 'Train, validation and test datasets', 'Baselines, leakage and model generalisation', 'Scikit-learn model workflow']],
      ['Week 16 — Data Preprocessing', ['Numerical and categorical features', 'Encoding, scaling and normalization', 'Missing-value imputation and outlier handling', 'Feature engineering and selection', 'Build a reproducible preprocessing pipeline']],
      ['Week 17 — Regression Algorithms', ['Linear and polynomial regression', 'Ridge and Lasso regularization', 'Regression metrics and residual analysis', 'Gradient descent for regression', 'Assignment: House price prediction']],
      ['Week 18 — Classification Algorithms', ['Logistic regression and Naive Bayes', 'KNN, decision trees and random forests', 'SVM and boosting concepts', 'Precision, recall, F1 and ROC-AUC', 'Assignment: Customer churn prediction']],
      ['Week 19 — Unsupervised Learning', ['Clustering problems and K-means', 'Hierarchical clustering', 'DBSCAN concepts', 'PCA and dimensionality reduction', 'Assignment: Customer segmentation']],
      ['Week 20 — Advanced Machine Learning', ['Cross-validation and hyperparameter tuning', 'Class imbalance and resampling', 'Model interpretation and SHAP', 'Model selection and error analysis', 'Training reproducibility']],
      ['Week 21 — Time Series Machine Learning', ['Time-series components and stationarity', 'Lag, rolling and calendar features', 'ARIMA and SARIMA concepts', 'Forecast validation', 'Time-series regression project']],
      ['Week 22 — Machine Learning Projects', ['End-to-end ML project structure', 'Data pipeline and experiment tracking', 'Model API development', 'Dockerizing an ML application', 'ML deployment and portfolio documentation']],
    ],
  },
  {
    id: 'deep-learning', name: 'Deep Learning', category: 'AI / ML', track: 'main', hoursPerTopic: 3,
    description: 'TensorFlow, Keras and PyTorch neural networks from fundamentals to sequence models.',
    baseTools: ['tensorflow', 'keras', 'pytorch'],
    modules: [
      ['Week 23 — Neural Network Fundamentals', ['Perceptron and artificial neurons', 'Activation functions', 'Forward propagation and loss functions', 'Backpropagation and gradient descent', 'Overfitting and regularization']],
      ['Week 24 — Neural Network Mathematics', ['Linear algebra for neural networks', 'Calculus and the chain rule', 'Computational graphs', 'Optimizers: SGD, momentum and Adam', 'Batch, mini-batch and epoch training']],
      ['Week 25 — TensorFlow and Keras', ['TensorFlow tensors and variables', 'Keras Sequential and Functional APIs', 'Data pipelines and callbacks', 'Image classification with Keras', 'Checkpointing and experiment tracking']],
      ['Week 26 — PyTorch', ['Tensors and autograd', 'PyTorch datasets and data loaders', 'Training and evaluation loops', 'Build a neural network in PyTorch', 'Compare TensorFlow and PyTorch workflows']],
      ['Week 27 — Advanced Deep Learning', ['Convolutional neural networks', 'Batch normalization and residual networks', 'Transfer learning', 'Model optimization and tuning', 'Image classification project']],
      ['Week 28 — Sequence Models', ['Recurrent neural networks', 'LSTM and GRU', 'Text classification', 'Attention mechanism', 'Transformer foundations']],
    ],
  },
  {
    id: 'computer-vision', name: 'Computer Vision', category: 'AI / ML', track: 'main', hoursPerTopic: 3,
    description: 'Image processing and object detection with OpenCV and YOLO11.',
    baseTools: ['opencv', 'yolo11', 'cvat'],
    modules: [
      ['Week 29 — Computer Vision Fundamentals', ['Pixels, channels and image formats', 'OpenCV resize, crop and transformations', 'Color spaces and image augmentation', 'Image classification workflow', 'Vision metrics and evaluation']],
      ['Week 30 — Object Detection', ['Bounding boxes and annotation formats', 'Intersection over Union', 'Precision, recall and mAP', 'YOLO architecture overview', 'Dataset collection, licensing and annotation']],
      ['Week 31 — Advanced Computer Vision', ['Train, validate and test splits', 'YOLO11 dataset configuration', 'Train and validate a YOLO11 model', 'Inference on images and video', 'Export and deploy a custom detection application']],
    ],
  },
  {
    id: 'nlp', name: 'Natural Language Processing', category: 'AI / ML', track: 'main', hoursPerTopic: 3,
    description: 'Text processing, representation, Transformers and applied NLP.',
    baseTools: ['nltk', 'hf'],
    modules: [
      ['Week 32 — NLP Fundamentals', ['NLP workflow and text data', 'Tokenization and normalization', 'Stop words, stemming and lemmatization', 'POS tagging and named entity recognition', 'Text cleaning project']],
      ['Week 33 — Text Representation', ['Bag of Words and TF-IDF', 'Word embeddings and word vectors', 'Word2Vec and GloVe concepts', 'Text similarity and clustering', 'Document representation project']],
      ['Week 34 — NLP Applications', ['Text classification', 'Sentiment analysis', 'Spam detection', 'Named entity extraction', 'Document classifier project']],
      ['Week 35 — Transformers', ['Attention mechanism in depth', 'Encoder and decoder models', 'Hugging Face Transformers', 'Fine-tuning a pretrained model', 'Deploy an NLP application']],
    ],
  },
  {
    id: 'generative-ai', name: 'Generative AI and LLMs', category: 'Generative AI', track: 'main', hoursPerTopic: 3,
    description: 'Prompting, LLM APIs, RAG, fine-tuning and production LLM applications.',
    baseTools: ['llmapi', 'langchain', 'vectordb'],
    modules: [
      ['Week 36 — Generative AI Fundamentals', ['What generative AI is', 'How LLMs work', 'Tokens and context windows', 'Embeddings and limitations', 'Pretraining, fine-tuning and hallucinations']],
      ['Week 37 — Prompt Engineering', ['Prompt structure and instructions', 'Zero-shot and few-shot prompting', 'Chain-of-thought and structured output', 'JSON mode and tool calling', 'Prompt evaluation and iteration']],
      ['Week 38 — LLM Development', ['Calling LLM APIs', 'Streaming responses', 'Function and tool calling', 'Rate limits and cost control', 'Error handling and logging']],
      ['Week 39 — RAG', ['Document loading and chunking', 'Embedding models and vector databases', 'Semantic search', 'RAG pipeline and retrieval', 'Citations, evaluation and optimization']],
      ['Week 40 — Fine-tuning and Advanced LLM', ['When to use fine-tuning', 'Dataset preparation', 'Training and evaluation workflows', 'Parameter-efficient tuning', 'Advanced LLM application project']],
    ],
  },
  {
    id: 'ai-agents', name: 'AI Agents and Agentic AI', category: 'Generative AI', track: 'main', hoursPerTopic: 3,
    description: 'Tool-using agents, memory, LangGraph, MCP and reliable multi-agent workflows.',
    baseTools: ['langchain', 'langgraph', 'mcp', 'crewai'],
    modules: [
      ['Week 41 — AI Agent Fundamentals', ['LLM, chatbot and agent differences', 'Tools, memory and planning', 'Agent loop and task decomposition', 'Human-in-the-loop controls', 'Agent safety boundaries']],
      ['Week 42 — Agent Development', ['Tool calling patterns', 'LangChain agent basics', 'LangGraph state and nodes', 'Agent memory and context', 'Build a research agent']],
      ['Week 43 — Advanced Agentic AI', ['Multi-agent collaboration', 'CrewAI concepts', 'OpenAI Agents SDK concepts', 'Model Context Protocol', 'Retries, tracing and guardrails']],
      ['Week 44 — Agentic AI Applications', ['Research assistant agent', 'Task planning agent', 'Data analysis agent', 'Persistent memory and external tools', 'Evaluate and deploy agent workflows']],
    ],
  },
  {
    id: 'development-devops', name: 'Development and DevOps', category: 'Development', track: 'main', hoursPerTopic: 3,
    description: 'Backend APIs, databases, containers, CI/CD, cloud deployment and operations.',
    baseTools: ['python', 'django', 'fastapi', 'docker', 'git', 'aws'],
    modules: [
      ['Week 45 — Advanced Backend Development', ['Django project structure and models', 'DRF views, serializers and permissions', 'FastAPI fundamentals and Pydantic', 'SQLAlchemy, Redis and background tasks', 'API testing and OpenAPI documentation']],
      ['Week 46 — Database and Backend Infrastructure', ['Database architecture and indexing', 'PostgreSQL and MongoDB', 'Transactions and ACID', 'Caching and message queues', 'Logging, secrets and exception handling']],
      ['Week 47 — Git, Linux and Docker', ['Git branches, merges and pull requests', 'Linux terminal and Bash', 'Docker images and containers', 'Dockerfile and Docker Compose', 'Nginx and environment configuration']],
      ['Week 48 — DevOps and CI/CD', ['CI/CD concepts and GitHub Actions', 'Automated testing and deployments', 'Monitoring and logging', 'Application security', 'Infrastructure as Code concepts']],
      ['Week 49 — Cloud and Deployment', ['AWS IAM, EC2 and S3', 'Managed databases and backups', 'Prometheus and Grafana', 'Deploy backend and frontend', 'MLflow and model deployment']],
    ],
  },
  {
    id: 'advanced-projects', name: 'Advanced Projects', category: 'Portfolio', track: 'main', hoursPerTopic: 6,
    description: 'Build complete data science and AI applications from data to deployment.',
    baseTools: ['python', 'fastapi', 'docker', 'mlflow'],
    modules: [
      ['Week 50 — End-to-End Data Science Project', ['Define a real business problem', 'Collect and prepare data', 'Build and evaluate models', 'Create a FastAPI or dashboard application', 'Deploy and document the project']],
      ['Week 51 — End-to-End AI Project', ['Build an AI-powered application', 'Integrate RAG or AI agents', 'Create backend APIs', 'Add authentication, logging and monitoring', 'Deploy and publish the portfolio demo']],
    ],
  },
  {
    id: 'revision-portfolio', name: 'Revision and Portfolio', category: 'Portfolio', track: 'main', hoursPerTopic: 4,
    description: 'Consolidate every skill, clean your portfolio and complete the final assessment.',
    baseTools: ['python', 'mysql', 'excel', 'powerbi'],
    modules: [
      ['Week 52 — Revision', ['Python, SQL and Excel revision', 'Power BI and statistics revision', 'ML and deep learning revision', 'NLP, RAG and agent revision', 'Docker, DevOps, interview questions and GitHub cleanup']],
      ['Day 365 — Final Assessment', ['Python coding assessment', 'SQL and Excel/Power BI assessment', 'Statistics assessment', 'ML and deep learning assessment', 'LLM/RAG, agent and deployment assessment']],
    ],
  },
  {
    id: 'dsa-cpp', name: 'DSA with C++', category: 'Programming', track: 'parallel', hoursPerTopic: 12,
    description: 'Daily 12 AM–1 AM data structures and algorithms practice in C++.',
    baseTools: ['cpp'],
    modules: [
      ['1. C++ Revision', ['C++ Basics', 'Variables and Data Types', 'Operators', 'If-Else Statements', 'Loops', 'Functions', 'Arrays', 'Strings', 'Pointers and References', 'Classes and Objects', 'OOP Concepts', 'Constructors and Destructors', 'STL Basics']],
      ['2. Time and Space Complexity', ['Time Complexity', 'Space Complexity', 'Big O Notation', 'Best, Average and Worst Case', 'Loop Complexity', 'Nested Loop Complexity', 'Recursive Complexity']],
      ['3. Arrays', ['Array Traversal', 'Insertion and Deletion', 'Reverse Array', 'Maximum and Minimum', 'Second Largest Element', 'Remove Duplicates', 'Rotate Array', 'Move Zeros', 'Merge Sorted Arrays', "Kadane's Algorithm", '2D Arrays', 'Matrix Problems']],
      ['4. Strings', ['String Basics', 'String Traversal', 'Reverse String', 'Palindrome', 'Anagram', 'Character Frequency', 'Remove Duplicates', 'Substrings', 'Subsequences', 'String Compression', 'Longest Common Prefix']],
      ['5. Searching', ['Linear Search', 'Binary Search', 'Recursive Binary Search', 'First and Last Occurrence', 'Lower Bound', 'Upper Bound', 'Search in Rotated Array', 'Search in 2D Matrix', 'Binary Search on Answer']],
      ['6. Sorting', ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort', 'Heap Sort', 'Counting Sort', 'Radix Sort', 'STL Sort', 'Custom Comparator']],
      ['7. Hashing', ['Hashing Basics', 'Hash Functions', 'Hash Maps', 'Hash Sets', 'Frequency Counting', 'Duplicate Detection', 'Two Sum', 'Subarray Sum', 'Hash Collisions']],
      ['8. Two Pointers', ['Opposite Direction Pointers', 'Same Direction Pointers', 'Fast and Slow Pointers', 'Pair Sum', 'Three Sum', 'Four Sum', 'Remove Duplicates', 'Container With Most Water', 'Trapping Rain Water']],
      ['9. Sliding Window', ['Sliding Window Basics', 'Fixed Size Window', 'Variable Size Window', 'Maximum Sum Window', 'Minimum Size Window', 'Longest Substring', 'Frequency-Based Window', 'Sliding Window Maximum']],
      ['10. Prefix Sum', ['Prefix Sum Basics', 'Running Sum', 'Suffix Sum', 'Range Sum', 'Subarray Sum', 'Prefix Sum with Hashing', '2D Prefix Sum', 'Difference Array', 'Prefix XOR']],
      ['11. Linked Lists', ['Linked List Basics', 'Singly Linked List', 'Doubly Linked List', 'Circular Linked List', 'Insertion and Deletion', 'Reverse Linked List', 'Middle of Linked List', 'Cycle Detection', 'Merge Two Lists', 'Remove Nth Node', 'Intersection of Linked Lists']],
      ['12. Stacks', ['Stack Basics', 'Stack Using Array', 'Stack Using Linked List', 'Push and Pop', 'Valid Parentheses', 'Infix, Prefix and Postfix', 'Expression Evaluation', 'Next Greater Element', 'Monotonic Stack', 'Min Stack']],
      ['13. Queues', ['Queue Basics', 'Queue Using Array', 'Queue Using Linked List', 'Circular Queue', 'Deque', 'Priority Queue', 'Queue Using Stacks', 'Stack Using Queues', 'Monotonic Queue', 'BFS Application']],
      ['14. Recursion', ['Recursion Basics', 'Base Condition', 'Recursive Calls', 'Call Stack', 'Recursion Tree', 'Factorial', 'Fibonacci', 'Reverse String', 'Recursion on Arrays', 'Recursive Binary Search', 'Recurrence Relations']],
      ['15. Backtracking', ['Backtracking Basics', 'Subsets', 'Subsequences', 'Permutations', 'Combinations', 'Combination Sum', 'N-Queens', 'Sudoku Solver', 'Word Search', 'Palindrome Partitioning']],
      ['16. Trees', ['Tree Basics', 'Tree Terminology', 'Root and Leaf Nodes', 'Tree Height and Depth', 'Binary Tree Introduction', 'Tree Representation', 'Tree Traversal', 'Preorder', 'Inorder', 'Postorder', 'Level Order']],
      ['17. Binary Trees', ['Binary Tree Basics', 'Full Binary Tree', 'Complete Binary Tree', 'Perfect Binary Tree', 'Balanced Binary Tree', 'Tree Height', 'Tree Diameter', 'Lowest Common Ancestor', 'Boundary Traversal', 'Vertical Traversal', 'Top and Bottom View', 'Zigzag Traversal', 'Path Sum']],
      ['18. BST (Binary Search Tree)', ['BST Basics', 'BST Properties', 'Search in BST', 'Insertion in BST', 'Deletion in BST', 'Minimum and Maximum', 'Inorder Successor', 'Inorder Predecessor', 'Validate BST', 'Kth Smallest Element', 'Kth Largest Element', 'Lowest Common Ancestor']],
      ['19. Heaps', ['Heap Basics', 'Min Heap', 'Max Heap', 'Heap Representation', 'Heap Insertion', 'Heap Deletion', 'Heapify', 'Build Heap', 'Heap Sort', 'Kth Largest Element', 'Kth Smallest Element']],
      ['20. Priority Queues', ['Priority Queue Basics', 'Min Priority Queue', 'Max Priority Queue', 'C++ STL Priority Queue', 'Custom Comparator', 'Pair-Based Priority Queue', 'Top K Elements', 'Merge K Sorted Lists', 'K Closest Points', 'Median from Data Stream']],
      ['21. Graphs', ['Graph Basics', 'Directed Graph', 'Undirected Graph', 'Weighted Graph', 'Unweighted Graph', 'Graph Representation', 'Adjacency Matrix', 'Adjacency List', 'Connected Components', 'Graph Traversal', 'Cycle Basics']],
      ['22. BFS', ['BFS Basics', 'Queue-Based Traversal', 'Visited Array', 'Level Order Traversal', 'Shortest Path in Unweighted Graph', 'Multi-Source BFS', 'Grid BFS', 'Connected Components', 'Bipartite Graph', 'Word Ladder']],
      ['23. DFS', ['DFS Basics', 'Recursive DFS', 'Iterative DFS', 'Stack-Based Traversal', 'Visited Array', 'Cycle Detection', 'Connected Components', 'DFS on Grid', 'Path Finding', 'Topological Sorting']],
      ['24. Greedy Algorithms', ['Greedy Basics', 'Greedy Choice Property', 'Activity Selection', 'Fractional Knapsack', 'Job Sequencing', 'Minimum Platforms', 'Jump Game', 'Gas Station', 'Meeting Rooms', 'Interval Scheduling']],
      ['25. Dynamic Programming', ['DP Basics', 'Memoization', 'Tabulation', 'Fibonacci DP', 'Climbing Stairs', 'Frog Jump', 'House Robber', '1D DP', '2D DP', 'Grid DP', '0/1 Knapsack', 'Subset Sum', 'Longest Common Subsequence', 'Longest Increasing Subsequence', 'Edit Distance']],
      ['26. Advanced Graphs', ['Topological Sorting', "Kahn's Algorithm", 'Cycle Detection', 'Disjoint Set Union', 'Union by Rank', 'Union by Size', 'Path Compression', "Dijkstra's Algorithm", 'Bellman-Ford Algorithm', 'Floyd-Warshall Algorithm', "Prim's Algorithm", "Kruskal's Algorithm", 'Minimum Spanning Tree', 'Strongly Connected Components', 'Bridges and Articulation Points']],
      ['27. Advanced DP', ['Advanced 2D DP', 'Knapsack Variations', 'Unbounded Knapsack', 'Matrix Chain Multiplication', 'Interval DP', 'Bitmask DP', 'DP on Trees', 'DP on Strings', 'DP with Binary Search', 'Space Optimization']],
      ['28. Additional DSA Topics', ['Bit Manipulation', 'Mathematics for DSA', 'Prime Numbers', 'GCD and LCM', 'Sieve of Eratosthenes', 'Trie', 'Trie Insertion and Search', 'Disjoint Set Union Revision', 'Segment Tree', 'Fenwick Tree', 'Monotonic Stack', 'Monotonic Queue', 'KMP Algorithm', 'Rabin-Karp Algorithm', 'Z Algorithm', 'Interval Problems']],
      ['29. Interview Preparation', ['C++ Interview Questions', 'OOP Interview Questions', 'STL Interview Questions', 'Array Interview Problems', 'String Interview Problems', 'Linked List Interview Problems', 'Stack and Queue Problems', 'Tree Interview Problems', 'Graph Interview Problems', 'Greedy Interview Problems', 'DP Interview Problems', 'Easy Coding Problems', 'Medium Coding Problems', 'Hard Coding Problems', 'Time and Space Complexity Questions', 'Mock Interviews', 'Online Coding Assessments', 'Final Revision']],
    ],
  },
  {
    id: 'english', name: 'English Speaking and Communication', category: 'Communication', track: 'parallel', hoursPerTopic: 6,
    description: 'A 30-day beginner-to-intermediate English grammar and speaking roadmap.',
    baseTools: [],
    modules: [
      ['Day 1: English alphabet, vowels, consonants and pronunciation', ['English alphabet', 'Vowels', 'Consonants', 'Pronunciation', 'Write 10 practice sentences']],
      ['Day 2: Parts of speech', ['Nouns', 'Pronouns', 'Adjectives', 'Verbs', 'Adverbs', 'Prepositions', 'Conjunctions', 'Interjections', 'Write 10 practice sentences']],
      ['Day 3: Nouns', ['Types of nouns', 'Proper nouns', 'Common nouns', 'Singular nouns', 'Plural nouns', 'Write 10 practice sentences']],
      ['Day 4: Pronouns', ['Personal pronouns', 'Demonstrative pronouns', 'Possessive pronouns', 'Relative pronouns', 'Pronoun usage', 'Write 10 practice sentences']],
      ['Day 5: Articles', ['Article A', 'Article An', 'Article The', 'Article usage', 'Write 10 practice sentences']],
      ['Day 6: Adjectives and adverbs', ['Adjectives', 'Types of adjectives', 'Adverbs', 'Types of adverbs', 'Write 10 practice sentences']],
      ['Day 7: Verbs', ['Main verbs', 'Helping verbs', 'Action verbs', 'Linking verbs', 'Write 10 practice sentences']],
      ['Day 8: Is, Am, Are', ['Use of is', 'Use of am', 'Use of are', 'Positive sentences', 'Negative sentences', 'Question sentences']],
      ['Day 9: Was, Were', ['Use of was', 'Use of were', 'Positive sentences', 'Negative sentences', 'Question sentences']],
      ['Day 10: Has, Have, Had', ['Use of has', 'Use of have', 'Use of had', 'Positive sentences', 'Negative sentences', 'Question sentences']],
      ['Day 11: Do, Does, Did', ['Use of do', 'Use of does', 'Use of did', 'Positive sentences', 'Negative sentences', 'Question sentences']],
      ['Day 12: Can, Could, May, Might', ['Use of can', 'Use of could', 'Use of may', 'Use of might', 'Positive, negative and question sentences']],
      ['Day 13: Should, Would, Must', ['Use of should', 'Use of would', 'Use of must', 'Positive, negative and question sentences']],
      ['Day 14: Prepositions, conjunctions and interjections', ['Prepositions', 'Conjunctions', 'Interjections', 'Sentence placement', 'Write 15 practice sentences']],
      ['Day 15: Simple Present and Present Continuous', ['Simple Present formula', 'Present Continuous formula', 'Positive sentences', 'Negative sentences', 'Questions', 'Daily-life examples']],
      ['Day 16: Present Perfect and Present Perfect Continuous', ['Present Perfect formula', 'Present Perfect Continuous formula', 'Positive sentences', 'Negative sentences', 'Questions', 'Daily-life examples']],
      ['Day 17: Simple Past and Past Continuous', ['Simple Past formula', 'Past Continuous formula', 'Positive sentences', 'Negative sentences', 'Questions', 'Daily-life examples']],
      ['Day 18: Past Perfect and Past Perfect Continuous', ['Past Perfect formula', 'Past Perfect Continuous formula', 'Positive sentences', 'Negative sentences', 'Questions', 'Daily-life examples']],
      ['Day 19: Simple Future and Future Continuous', ['Simple Future formula', 'Future Continuous formula', 'Positive sentences', 'Negative sentences', 'Questions', 'Daily-life examples']],
      ['Day 20: Future Perfect and Future Perfect Continuous', ['Future Perfect formula', 'Future Perfect Continuous formula', 'Positive sentences', 'Negative sentences', 'Questions', 'Daily-life examples']],
      ['Day 21: Revision of all 12 tenses', ['Present tenses', 'Past tenses', 'Future tenses', 'Sentence structures', 'Positive, negative and question sentences', 'Hindi-to-English translation']],
      ['Day 22: WH questions', ['What', 'Why', 'When', 'Where', 'Who', 'How', 'Question formation']],
      ['Day 23: Yes/No questions', ['Question formation', 'Subject-verb agreement', 'Positive and negative answers', 'Daily conversation practice']],
      ['Day 24: Active and Passive Voice', ['Active voice', 'Passive voice', 'Voice conversion', 'Common tenses in passive voice', 'Practice sentences']],
      ['Day 25: Direct and Indirect Speech', ['Direct speech', 'Indirect speech', 'Reporting verbs', 'Tense changes', 'Practice sentences']],
      ['Day 26: Conditional sentences and modal verbs', ['Zero conditional', 'First conditional', 'Second conditional', 'Third conditional', 'Modal verbs']],
      ['Day 27: Daily-use vocabulary and common expressions', ['10 new words', 'Hindi meanings', 'Common expressions', 'Speaking practice', 'Sentence writing']],
      ['Day 28: Self-introduction and daily conversations', ['Personal introduction', 'Family introduction', 'Hobbies', 'Daily routine', 'Common conversations']],
      ['Day 29: Storytelling and descriptions', ['Story structure', 'Describing people', 'Describing places', 'Sequencing words', 'Speaking practice']],
      ['Day 30: Interview communication and final speaking test', ['Interview introduction', 'Common interview questions', 'Clear pronunciation', 'Confident answers', 'Final speaking test']],
    ],
  },
];

export const MAIN_TRACK_ORDER: string[] = [
  'data-analytics',
  'excel-power-bi',
  'math-stats',
  'machine-learning',
  'deep-learning',
  'computer-vision',
  'nlp',
  'generative-ai',
  'ai-agents',
  'development-devops',
  'advanced-projects',
  'revision-portfolio',
];
