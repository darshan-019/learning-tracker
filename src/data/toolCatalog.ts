export interface SeedTool {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  /** Lower-case phrases; a topic whose title contains one is linked to this tool when seeding. */
  kw: string[];
}

export const SEED_TOOLS: SeedTool[] = [
  // Programming
  { id: 'python', name: 'Python', category: 'Programming', description: 'General-purpose language used across analytics, ML and backend work.', url: 'https://docs.python.org/3/', kw: ['python'] },
  { id: 'cpp', name: 'C++', category: 'Programming', description: 'Language used for data structures and algorithms practice.', url: 'https://cppreference.com/', kw: [] },
  { id: 'htmlcssjs', name: 'HTML, CSS & JavaScript', category: 'Frontend', description: 'Core web platform technologies.', url: 'https://developer.mozilla.org/', kw: ['html', 'css', 'javascript', 'dom and'] },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', description: 'Typed superset of JavaScript.', url: 'https://www.typescriptlang.org/docs/', kw: ['typescript'] },
  { id: 'react', name: 'React', category: 'Frontend', description: 'Component-based UI library.', url: 'https://react.dev/', kw: ['react'] },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', description: 'React framework for full-stack web apps.', url: 'https://nextjs.org/docs', kw: ['next.js'] },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', description: 'Utility-first CSS framework.', url: 'https://tailwindcss.com/docs', kw: ['tailwind'] },
  { id: 'playwright', name: 'Playwright', category: 'Frontend', description: 'End-to-end browser testing.', url: 'https://playwright.dev/', kw: ['playwright'] },
  // Notebooks & data libs
  { id: 'jupyter', name: 'Jupyter Notebook', category: 'Notebooks', description: 'Interactive notebooks for code, notes and charts.', url: 'https://jupyter.org/', kw: ['jupyter'] },
  { id: 'colab', name: 'Google Colab', category: 'Notebooks', description: 'Free hosted notebooks with GPU access.', url: 'https://colab.research.google.com/', kw: ['colab'] },
  { id: 'numpy', name: 'NumPy', category: 'Data Libraries', description: 'Fast n-dimensional arrays and numerical computing.', url: 'https://numpy.org/doc/', kw: ['numpy'] },
  { id: 'pandas', name: 'Pandas', category: 'Data Libraries', description: 'DataFrames for data cleaning and analysis.', url: 'https://pandas.pydata.org/docs/', kw: ['pandas', 'dataframe'] },
  { id: 'matplotlib', name: 'Matplotlib', category: 'Visualization', description: 'Foundational plotting library for Python.', url: 'https://matplotlib.org/', kw: ['matplotlib'] },
  { id: 'seaborn', name: 'Seaborn', category: 'Visualization', description: 'Statistical charts built on Matplotlib.', url: 'https://seaborn.pydata.org/', kw: ['seaborn'] },
  { id: 'plotly', name: 'Plotly', category: 'Visualization', description: 'Interactive charts and dashboards.', url: 'https://plotly.com/python/', kw: ['plotly'] },
  { id: 'scipy', name: 'SciPy', category: 'Data Libraries', description: 'Scientific computing and statistical tests.', url: 'https://docs.scipy.org/', kw: ['hypothesis', 'confidence intervals'] },
  { id: 'statsmodels', name: 'Statsmodels', category: 'Data Libraries', description: 'Statistical modelling and time series.', url: 'https://www.statsmodels.org/', kw: ['correlation and regression'] },
  // BI
  { id: 'excel', name: 'Microsoft Excel', category: 'BI & Spreadsheets', description: 'Spreadsheets, formulas, PivotTables and dashboards.', url: 'https://support.microsoft.com/excel', kw: ['excel', 'pivottable'] },
  { id: 'powerquery', name: 'Power Query', category: 'BI & Spreadsheets', description: 'Data import and transformation in Excel and Power BI.', url: 'https://learn.microsoft.com/power-query/', kw: ['power query'] },
  { id: 'powerbi', name: 'Power BI', category: 'BI & Spreadsheets', description: 'Business intelligence reports and dashboards.', url: 'https://learn.microsoft.com/power-bi/', kw: ['power bi'] },
  { id: 'dax', name: 'DAX', category: 'BI & Spreadsheets', description: 'Formula language for Power BI measures.', url: 'https://learn.microsoft.com/dax/', kw: ['dax', 'measures', 'calculate'] },
  // Databases
  { id: 'mysql', name: 'MySQL', category: 'Databases', description: 'Relational database for SQL practice.', url: 'https://dev.mysql.com/doc/', kw: ['mysql'] },
  { id: 'postgres', name: 'PostgreSQL', category: 'Databases', description: 'Advanced open-source relational database.', url: 'https://www.postgresql.org/docs/', kw: ['postgres'] },
  { id: 'mongodb', name: 'MongoDB', category: 'Databases', description: 'Document-oriented NoSQL database.', url: 'https://www.mongodb.com/docs/', kw: ['mongo'] },
  { id: 'redis', name: 'Redis', category: 'Databases', description: 'In-memory store for caching and queues.', url: 'https://redis.io/docs/', kw: ['redis'] },
  { id: 'vectordb', name: 'Vector Databases (FAISS, Chroma)', category: 'Databases', description: 'Similarity search over embeddings for RAG.', url: 'https://faiss.ai/', kw: ['vector database', 'semantic search', 'rag pipeline'] },
  // ML / DL
  { id: 'sklearn', name: 'Scikit-learn', category: 'Machine Learning', description: 'Classical ML algorithms, preprocessing and evaluation.', url: 'https://scikit-learn.org/stable/', kw: ['scikit'] },
  { id: 'xgboost', name: 'XGBoost', category: 'Machine Learning', description: 'Gradient boosting library.', url: 'https://xgboost.readthedocs.io/', kw: ['xgboost'] },
  { id: 'lightgbm', name: 'LightGBM', category: 'Machine Learning', description: 'Fast gradient boosting framework.', url: 'https://lightgbm.readthedocs.io/', kw: ['lightgbm'] },
  { id: 'shap', name: 'SHAP', category: 'Machine Learning', description: 'Model interpretation with Shapley values.', url: 'https://shap.readthedocs.io/', kw: ['shap'] },
  { id: 'tensorflow', name: 'TensorFlow', category: 'Deep Learning', description: 'End-to-end deep learning platform.', url: 'https://www.tensorflow.org/', kw: ['tensorflow'] },
  { id: 'keras', name: 'Keras', category: 'Deep Learning', description: 'High-level neural network API.', url: 'https://keras.io/', kw: ['keras'] },
  { id: 'pytorch', name: 'PyTorch', category: 'Deep Learning', description: 'Flexible deep learning framework.', url: 'https://pytorch.org/docs/', kw: ['pytorch'] },
  { id: 'opencv', name: 'OpenCV', category: 'Computer Vision', description: 'Image and video processing library.', url: 'https://docs.opencv.org/', kw: ['opencv'] },
  { id: 'yolo11', name: 'YOLO11 (Ultralytics)', category: 'Computer Vision', description: 'Real-time object detection models.', url: 'https://docs.ultralytics.com/', kw: ['yolo'] },
  { id: 'cvat', name: 'CVAT / Roboflow', category: 'Computer Vision', description: 'Image annotation and dataset management.', url: 'https://roboflow.com/', kw: ['cvat', 'roboflow', 'annotation'] },
  { id: 'nltk', name: 'NLTK / spaCy', category: 'NLP', description: 'Classic NLP toolkits for text processing.', url: 'https://www.nltk.org/', kw: ['tokenization', 'stemming', 'lemmatization', 'part-of-speech', 'named entity'] },
  { id: 'hf', name: 'Hugging Face', category: 'NLP', description: 'Pretrained Transformers, datasets and model hub.', url: 'https://huggingface.co/docs', kw: ['hugging face'] },
  // GenAI
  { id: 'llmapi', name: 'LLM APIs', category: 'Generative AI', description: 'Hosted LLM APIs for chat, tools and embeddings.', url: 'https://docs.anthropic.com/', kw: ['llm api', 'streaming responses', 'prompt'] },
  { id: 'langchain', name: 'LangChain', category: 'Generative AI', description: 'Framework for LLM apps and agents.', url: 'https://python.langchain.com/', kw: ['langchain'] },
  { id: 'langgraph', name: 'LangGraph', category: 'Generative AI', description: 'Graph-based stateful agent workflows.', url: 'https://langchain-ai.github.io/langgraph/', kw: ['langgraph'] },
  { id: 'crewai', name: 'CrewAI', category: 'Generative AI', description: 'Multi-agent collaboration framework.', url: 'https://docs.crewai.com/', kw: ['crewai'] },
  { id: 'mcp', name: 'Model Context Protocol', category: 'Generative AI', description: 'Open protocol for connecting agents to tools.', url: 'https://modelcontextprotocol.io/', kw: ['model context protocol', 'mcp'] },
  // Backend
  { id: 'django', name: 'Django & DRF', category: 'Backend', description: 'Batteries-included web framework and REST toolkit.', url: 'https://docs.djangoproject.com/', kw: ['django'] },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', description: 'Modern async Python API framework.', url: 'https://fastapi.tiangolo.com/', kw: ['fastapi', 'openapi'] },
  { id: 'pydantic', name: 'Pydantic', category: 'Backend', description: 'Data validation using Python type hints.', url: 'https://docs.pydantic.dev/', kw: ['pydantic'] },
  { id: 'sqlalchemy', name: 'SQLAlchemy', category: 'Backend', description: 'Python SQL toolkit and ORM.', url: 'https://docs.sqlalchemy.org/', kw: ['sqlalchemy'] },
  { id: 'pytest', name: 'pytest', category: 'Backend', description: 'Python testing framework.', url: 'https://docs.pytest.org/', kw: ['pytest'] },
  { id: 'celery', name: 'Celery', category: 'Backend', description: 'Distributed task queue.', url: 'https://docs.celeryq.dev/', kw: ['celery'] },
  // DevOps
  { id: 'git', name: 'Git', category: 'DevOps', description: 'Distributed version control.', url: 'https://git-scm.com/doc', kw: ['git fundamentals', 'pull requests'] },
  { id: 'github', name: 'GitHub', category: 'DevOps', description: 'Code hosting and collaboration.', url: 'https://docs.github.com/', kw: ['github'] },
  { id: 'gha', name: 'GitHub Actions', category: 'DevOps', description: 'CI/CD workflows in GitHub.', url: 'https://docs.github.com/actions', kw: ['github actions', 'ci/cd'] },
  { id: 'linux', name: 'Linux & Bash', category: 'DevOps', description: 'Terminal, shell scripting and servers.', url: 'https://linuxjourney.com/', kw: ['linux', 'bash'] },
  { id: 'docker', name: 'Docker', category: 'DevOps', description: 'Containers for reproducible deployment.', url: 'https://docs.docker.com/', kw: ['docker', 'containers'] },
  { id: 'nginx', name: 'Nginx', category: 'DevOps', description: 'Web server and reverse proxy.', url: 'https://nginx.org/en/docs/', kw: ['nginx'] },
  { id: 'aws', name: 'AWS', category: 'Cloud', description: 'Amazon Web Services: IAM, EC2, S3 and more.', url: 'https://docs.aws.amazon.com/', kw: ['aws', 'cloud computing'] },
  { id: 'prometheus', name: 'Prometheus & Grafana', category: 'Cloud', description: 'Metrics collection and dashboards.', url: 'https://prometheus.io/docs/', kw: ['prometheus'] },
  // MLOps / DE
  { id: 'mlflow', name: 'MLflow', category: 'MLOps', description: 'Experiment tracking and model registry.', url: 'https://mlflow.org/docs/latest/', kw: ['mlflow', 'experiment tracking'] },
  { id: 'dvc', name: 'DVC', category: 'MLOps', description: 'Data and model version control.', url: 'https://dvc.org/doc', kw: ['dvc'] },
  { id: 'airflow', name: 'Apache Airflow', category: 'Data Engineering', description: 'Workflow orchestration for pipelines.', url: 'https://airflow.apache.org/docs/', kw: ['airflow'] },
  { id: 'spark', name: 'Spark / PySpark', category: 'Data Engineering', description: 'Distributed data processing.', url: 'https://spark.apache.org/docs/latest/', kw: ['spark'] },
];
