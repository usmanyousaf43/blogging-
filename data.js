// Enhanced blog data with more posts and categories
const posts = [
  {
    id: 1,
    title: "The Future of Quantum Computing",
    category: "Tech News",
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-14",
    author: "John Doe",
    content:
      "Quantum computing is set to revolutionize technology with unprecedented processing power. This article explores the latest advancements in quantum processors and their potential applications in cryptography, AI, and more. Recent breakthroughs from IBM, Google, and other tech giants are bringing us closer to practical quantum computers that could solve complex problems in seconds that would take classical computers years to process.",
    featured: true,
    trending: true,
  },
  {
    id: 2,
    title: "Apple's AR Glasses: What to Expect in 2025",
    category: "Tech News",
    image:
      "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-13",
    author: "Jane Smith",
    content:
      "Apple is rumored to launch its AR glasses in late 2025. This article dives into the expected features, including augmented reality interfaces, integration with iOS, and potential use cases in gaming and productivity. The glasses are expected to feature advanced displays, spatial computing capabilities, and seamless integration with the Apple ecosystem.",
    featured: false,
    trending: true,
  },
  {
    id: 3,
    title: "Top 10 Games to Watch in 2025",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-12",
    author: "Alice Johnson",
    content:
      "From immersive open-world adventures to competitive multiplayer titles, 2025 promises a stellar lineup of games. We review the top 10 games you should keep an eye on, including their gameplay mechanics, release dates, and what makes them special. This year brings us everything from AAA blockbusters to innovative indie titles.",
    featured: true,
    trending: false,
  },
  {
    id: 4,
    title: "Next-Gen Gaming Consoles: PS6 vs Xbox Series Z",
    category: "Gaming",
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-11",
    author: "Bob Brown",
    content:
      "The latest gaming consoles from Sony and Microsoft are here with revolutionary features. This article covers their specs, backward compatibility, and how they enhance gaming experiences with 8K visuals, ray tracing, and AI-powered game optimization. We compare performance, exclusive games, and value propositions.",
    featured: false,
    trending: true,
  },
  {
    id: 5,
    title: "Best Productivity Apps for 2025",
    category: "Apps",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-10",
    author: "Charlie Davis",
    content:
      "Boost your productivity with these top apps for 2025. From AI-powered task managers to collaborative note-taking tools, we explore features, pricing, and compatibility to help you stay organized and efficient. These apps leverage machine learning to understand your work patterns and optimize your workflow.",
    featured: true,
    trending: false,
  },
  {
    id: 6,
    title: "Social Media Apps Redefining Connectivity",
    category: "Apps",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-09",
    author: "Diana Wilson",
    content:
      "New social media platforms are changing how we connect and share. This comprehensive review covers emerging apps that prioritize privacy, authentic connections, and meaningful interactions over endless scrolling. We examine their unique features and growing user bases.",
    featured: false,
    trending: true,
  },
  {
    id: 7,
    title: "ChatGPT-4 vs Claude 3: AI Assistant Showdown",
    category: "AI Tools",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-08",
    author: "Dr. Emily Chen",
    content:
      "A detailed comparison of the leading AI assistants in 2025. We test their capabilities in writing, coding, analysis, and creative tasks to help you choose the right AI companion for your needs. Both models show impressive improvements in reasoning and contextual understanding.",
    featured: true,
    trending: true,
  },
  {
    id: 8,
    title: "Top 15 AI Tools Every Professional Needs",
    category: "AI Tools",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-07",
    author: "Michael Rodriguez",
    content:
      "Discover the essential AI tools that are transforming professional workflows across industries. From content creation to data analysis, these tools can significantly boost your productivity and creativity. We cover both free and premium options with real-world use cases.",
    featured: false,
    trending: true,
  },
  {
    id: 9,
    title: "Visual Studio Code 2025: New Features Guide",
    category: "Software",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-06",
    author: "Sarah Kim",
    content:
      "Microsoft's popular code editor gets major updates in 2025. We explore the new AI-powered coding assistance, improved debugging tools, and enhanced collaboration features that make VS Code even more powerful for developers. The new version includes better performance and customization options.",
    featured: true,
    trending: false,
  },
  {
    id: 10,
    title: "Docker vs Kubernetes: Container Orchestration",
    category: "Software",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-05",
    author: "David Park",
    content:
      "Understanding the differences between Docker and Kubernetes for modern application deployment. This guide covers when to use each tool, their strengths and limitations, and best practices for containerized applications. We include practical examples and deployment strategies.",
    featured: false,
    trending: true,
  },
  {
    id: 11,
    title: "Cybersecurity Trends: Protecting Your Data in 2025",
    category: "Tech News",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-04",
    author: "Lisa Thompson",
    content:
      "As cyber threats evolve, so must our defense strategies. This article examines the latest cybersecurity trends, emerging threats, and cutting-edge protection technologies. We discuss AI-powered security solutions, zero-trust architecture, and quantum-resistant encryption methods.",
    featured: true,
    trending: true,
  },
  {
    id: 12,
    title: "Indie Game Spotlight: Hidden Gems of 2025",
    category: "Gaming",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-03",
    author: "Tom Anderson",
    content:
      "Discover amazing indie games that deserve your attention. From innovative puzzle games to emotional storytelling experiences, these independent developers are pushing creative boundaries. We highlight unique gameplay mechanics and artistic achievements in the indie gaming scene.",
    featured: false,
    trending: false,
  },
  {
    id: 13,
    title: "Mobile App Development: Flutter vs React Native",
    category: "Apps",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-02",
    author: "Jennifer Lee",
    content:
      "Choosing the right framework for cross-platform mobile development. We compare Flutter and React Native in terms of performance, development speed, community support, and long-term viability. Real-world case studies show the strengths of each approach.",
    featured: true,
    trending: false,
  },
  {
    id: 14,
    title: "AI Image Generators: Midjourney vs DALL-E 3",
    category: "AI Tools",
    image:
      "https://images.unsplash.com/photo-1686191128892-4d4e3e8b3c5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-08-01",
    author: "Alex Rivera",
    content:
      "The battle of AI image generation tools continues with impressive improvements. We test the latest versions of popular AI art generators, comparing their capabilities, pricing, and output quality. Learn which tool is best for different creative projects and professional use cases.",
    featured: false,
    trending: true,
  },
  {
    id: 15,
    title: "Open Source Software: Building the Future Together",
    category: "Software",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: "2025-07-31",
    author: "Maria Garcia",
    content:
      "The open source movement continues to drive innovation across the tech industry. This article explores successful open source projects, their impact on software development, and how developers can contribute to the community. We discuss licensing, governance, and sustainability models.",
    featured: true,
    trending: false,
  },
]

// Enhanced slider images with more variety
const sliderImages = [
  {
    url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "The Future of Quantum Computing",
    description: "Exploring breakthrough technologies that will reshape our digital world",
  },
  {
    url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "AI Revolution in 2025",
    description: "How artificial intelligence is transforming every industry",
  },
  {
    url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "Gaming's Next Generation",
    description: "Immersive experiences and cutting-edge technology in modern gaming",
  },
  {
    url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "Cybersecurity in the Digital Age",
    description: "Protecting data and privacy in an interconnected world",
  },
  {
    url: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "Productivity Apps Revolution",
    description: "Tools and applications that are changing how we work and collaborate",
  },
]
