// Extracted from your HTML file. Edit text here.
export const modelGroups = [
  {
    "id": "1",
    "title": "Build & specialize",
    "caption": "Choose a starting model and shape its behavior around your business.",
    "services": [
      {
        "name": "Foundation LLM Development from Scratch",
        "text": "Design the architecture and tokenizer, pre-train on an agreed corpus and post-train the model for its intended tasks."
      },
      {
        "name": "Custom LLM Development",
        "text": "Adapt a language model to the inputs and outputs your software needs, such as turning service notes into structured records."
      },
      {
        "name": "Domain-Specific LLMs",
        "text": "Teach a model your industry vocabulary and test how it handles representative tasks, such as classifying manufacturing faults."
      },
      {
        "name": "LLM Fine-Tuning",
        "text": "Use supervised examples, LoRA or QLoRA adapters, and preference optimization where appropriate to shape how the model responds."
      },
      {
        "name": "Continued Pre-Training",
        "text": "Continue training an existing foundation model on approved domain material so it learns patterns in your business language."
      }
    ]
  },
  {
    "id": "2",
    "title": "Languages, formats & tasks",
    "caption": "Match the model to the material and decisions your teams work with.",
    "services": [
      {
        "name": "Small Language Models (SLMs)",
        "text": "Build compact models for a focused task when memory, response time or operating budget limits your deployment options."
      },
      {
        "name": "Multimodal AI Models",
        "text": "Combine the formats your workflow uses, such as an equipment photo, a technician’s audio note and a service document. Scope can also cover text and video."
      },
      {
        "name": "Multilingual Language Models",
        "text": "Train or adapt models for the regional and international languages your customers use, then evaluate quality separately in each language."
      },
      {
        "name": "RAG & Knowledge-Based AI",
        "text": "Use retrieval-augmented generation to look up relevant passages from approved business or external sources and ground answers in those passages."
      },
      {
        "name": "Reasoning & Specialized AI Models",
        "text": "Adapt and test models for defined reasoning tasks, such as checking a proposed configuration against a set of technical constraints."
      }
    ]
  },
  {
    "id": "3",
    "title": "Deployment & operations",
    "caption": "Fit the model to your infrastructure, quality targets and running costs.",
    "services": [
      {
        "name": "Model Distillation & Quantization",
        "text": "Transfer selected capabilities to a smaller model or lower numerical precision, then measure changes in quality, speed and memory use."
      },
      {
        "name": "Open-Source Model Customization",
        "text": "Select a suitable open-weight model, review its licence and adapt its behavior and deployment to your application."
      },
      {
        "name": "Private & Enterprise LLM Deployment",
        "text": "Deploy on cloud, private or on-premises infrastructure with access controls and data handling aligned to your requirements."
      },
      {
        "name": "Multi-LLM Integration & Intelligent Routing",
        "text": "Route requests to different models by task difficulty, required capabilities, response time and cost."
      },
      {
        "name": "LLMOps & Model Optimization",
        "text": "Version models and datasets, evaluate releases, monitor quality and cost, and manage security checks and rollback."
      }
    ]
  }
];

export const agentCategories = [
  {
    "id": "cat-agents",
    "count": "14 specialist services",
    "name": "AI Agent Development",
    "lead": "Give a software agent a defined task, approved tools and clear completion criteria. A support agent, for example, can look up an order and draft a reply for review.",
    "example": "An order-status agent. Looks up an order and drafts a response for a support reviewer.",
    "columns": [
      {
        "title": "Purpose-built agents",
        "services": [
          {
            "name": "Custom AI Agent Development",
            "text": "Build an agent around one business objective, with agreed inputs, permissions and a measurable result."
          },
          {
            "name": "Task Execution Agents",
            "text": "Carry out bounded tasks such as updating a record or preparing a report, and record the outcome."
          },
          {
            "name": "AI Coding & Software Development Agents",
            "text": "Help engineers write code, diagnose defects and run tests within the team’s review process."
          },
          {
            "name": "Browser & Computer-Use Agents",
            "text": "Operate authorized web and desktop applications to complete defined actions, with checkpoints for sensitive steps."
          },
          {
            "name": "Business Operations Agents",
            "text": "Handle repetitive activities such as routing requests, gathering missing details and preparing handoffs."
          }
        ]
      },
      {
        "title": "Knowledge and service operations",
        "services": [
          {
            "name": "Research & Knowledge Agents",
            "text": "Retrieve material from approved sources, summarize findings and preserve references for review."
          },
          {
            "name": "Data Analysis Agents",
            "text": "Read authorized structured data, perform defined analyses and provide tables or explanations for a business question."
          },
          {
            "name": "Customer Support Agents",
            "text": "Identify a customer’s request, retrieve relevant information and escalate exceptions to a support team."
          },
          {
            "name": "Document Processing Agents",
            "text": "Classify incoming files, extract selected fields and flag uncertain values for a reviewer."
          }
        ]
      },
      {
        "title": "Integration and reliability",
        "services": [
          {
            "name": "API-Based AI Agents",
            "text": "Connect agents to authorized business APIs so they can read records and perform scoped updates."
          },
          {
            "name": "MCP-Based Agent Integration",
            "text": "Use the Model Context Protocol to expose selected tools and data sources to agents through a structured interface."
          },
          {
            "name": "Personalized AI Agents",
            "text": "Tailor an agent’s tasks, preferences and access to an individual or team."
          },
          {
            "name": "Enterprise AI Agents",
            "text": "Integrate agents with company identity, infrastructure and audit controls for deployment inside the organization."
          },
          {
            "name": "Agent Training & Optimization",
            "text": "Test task completion, tool choice and error handling on representative examples, then improve weak steps."
          }
        ]
      }
    ],
    "interest": "agents",
    "cta": "Build Your Custom AI Agent"
  },
  {
    "id": "cat-systems",
    "count": "17 specialist services",
    "name": "Agentic AI & Autonomous Systems Development",
    "lead": "Coordinate models, specialist agents and business systems across a multi-step process. Set permissions, review points and escalation rules before a workflow takes action.",
    "example": "An invoice review workflow. Matches an invoice to its purchase order and routes exceptions to the finance team.",
    "columns": [
      {
        "title": "Design and coordinate",
        "services": [
          {
            "name": "Custom Agentic AI Development",
            "text": "Translate a business objective into a workflow with defined tasks, tool access and a test for completion."
          },
          {
            "name": "Autonomous AI Systems",
            "text": "Allow a system to act independently within agreed boundaries and pause when it encounters an exception."
          },
          {
            "name": "Multi-Agent Systems",
            "text": "Assign distinct responsibilities to specialist agents and define how they exchange work and verify results."
          },
          {
            "name": "Agent-to-Agent (A2A) Integration",
            "text": "Connect compatible agents so they can exchange task requests, progress updates and results."
          },
          {
            "name": "AI Agent Orchestration",
            "text": "Manage task sequence, delegation and routing across agents, models and business tools."
          },
          {
            "name": "AI Workforce Development",
            "text": "Design role-specific digital workers with assigned queues, responsibilities and human supervisors."
          }
        ]
      },
      {
        "title": "Build operating workflows",
        "services": [
          {
            "name": "Autonomous Workflow Automation",
            "text": "Automate repeatable sequences such as document intake, record matching and exception routing."
          },
          {
            "name": "AI Task Execution Platforms",
            "text": "Build a workspace to submit tasks, track progress and review deliverables against agreed criteria."
          },
          {
            "name": "Agentic Software Development Platforms",
            "text": "Connect planning, coding, testing and delivery tools with engineering review at release points."
          },
          {
            "name": "AI-Powered Business Process Automation",
            "text": "Add classification and decision support to existing processes, including who can approve the next action."
          },
          {
            "name": "AI Memory & Context Management",
            "text": "Manage what a workflow retains, retrieves and expires across tasks, teams or sessions."
          },
          {
            "name": "AI Planning & Reasoning Systems",
            "text": "Break an objective into verifiable steps and adjust the plan when new information becomes available."
          }
        ]
      },
      {
        "title": "Evaluate and govern",
        "services": [
          {
            "name": "Self-Evaluating AI Workflows",
            "text": "Check intermediate outputs against defined rules, flag failures and retry within agreed limits."
          },
          {
            "name": "Human-in-the-Loop Systems",
            "text": "Route sensitive actions and ambiguous decisions to an authorized reviewer before proceeding."
          },
          {
            "name": "Enterprise Agentic AI Integration",
            "text": "Connect workflows to approved CRM, ERP and other enterprise systems with scoped access."
          },
          {
            "name": "Advanced AI Research & Prototyping",
            "text": "Prototype a new architecture or approach and test its feasibility against a specific business task."
          },
          {
            "name": "AgentOps & AI Governance",
            "text": "Track task outcomes, permissions, incidents and costs so operators can investigate and improve a workflow."
          }
        ]
      }
    ],
    "interest": "systems",
    "cta": "Build Your Agentic AI System"
  },
  {
    "id": "cat-assistants",
    "count": "13 specialist services",
    "name": "Intelligent AI Assistant Development",
    "lead": "Give customers or employees a conversational way to use your knowledge and software. Design the assistant around who will use it, what it can access and when a person should take over.",
    "example": "A policy assistant. Answers an employee’s question using the company handbook and links to the source.",
    "columns": [
      {
        "title": "Interaction and access",
        "services": [
          {
            "name": "Custom AI Assistant Development",
            "text": "Design an assistant around the questions, tasks and business systems that matter to your users."
          },
          {
            "name": "Conversational AI Assistants",
            "text": "Support chat-based questions and follow-up turns that keep track of the user’s current task."
          },
          {
            "name": "Voice AI Assistants",
            "text": "Enable spoken requests and responses in selected languages for phone, mobile or hands-free use."
          },
          {
            "name": "Multimodal AI Assistants",
            "text": "Let users discuss text, images, documents, audio or video within a single task."
          }
        ]
      },
      {
        "title": "Roles and knowledge",
        "services": [
          {
            "name": "Enterprise AI Assistants",
            "text": "Help employees find information and use internal systems according to their role and permissions."
          },
          {
            "name": "Personal AI Assistants",
            "text": "Organize individual tasks, notes and reminders around a user’s preferences."
          },
          {
            "name": "Executive AI Assistants",
            "text": "Coordinate scheduling, prepare meeting briefs and surface follow-ups from approved sources."
          },
          {
            "name": "AI Copilot Development",
            "text": "Embed suggestions, explanations or drafting assistance directly inside the software your team uses."
          },
          {
            "name": "Knowledge-Based AI Assistants",
            "text": "Answer questions using approved private databases and business documents, with source references where available."
          }
        ]
      },
      {
        "title": "Channels and delivery",
        "services": [
          {
            "name": "Mobile & Web AI Assistants",
            "text": "Integrate assistant experiences into a mobile app, a website or both."
          },
          {
            "name": "Multilingual AI Assistants",
            "text": "Adapt conversations to regional and international audiences and test them with representative queries in each language."
          },
          {
            "name": "Real-Time AI Assistants",
            "text": "Design responsive interactions for time-sensitive conversations and test latency in the intended environment."
          },
          {
            "name": "White-Label AI Assistants",
            "text": "Deliver an assistant with your branding, interface and agreed configuration for business customers."
          }
        ]
      }
    ],
    "interest": "assistants",
    "cta": "Build Your Intelligent AI Assistant"
  }
];

export const engineering = [
  "AI Consulting & Solution Architecture",
  "Data Engineering & Model Training",
  "Custom Software & AI Application Development",
  "API, MCP & A2A Integration",
  "Cloud & Private AI Infrastructure",
  "AI Security, Testing & Evaluation",
  "AI Cost & Performance Optimization",
  "Deployment, Maintenance & Continuous Improvement"
];


