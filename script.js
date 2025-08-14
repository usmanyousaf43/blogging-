// Enhanced Modern Blog JavaScript
const posts = [] // Declare posts variable
const sliderImages = [] // Declare sliderImages variable

class ModernBlog {
  constructor() {
    this.currentSlide = 0
    this.slides = []
    this.isAutoPlaying = true
    this.autoPlayInterval = null
    this.theme = localStorage.getItem("theme") || "light"
    this.postsPerPage = 6
    this.currentPage = 1

    this.init()
  }

  init() {
    this.setupTheme()
    this.setupLoader()
    this.setupNavigation()
    this.setupSearch()
    this.setupSlider()
    this.setupCategoryFilters()
    this.setupNewsletterForm()
    this.setupLoadMore()
    this.renderContent()
    this.setupIntersectionObserver()
  }

  setupTheme() {
    const themeToggle = document.getElementById("themeToggle")
    const themeIcon = themeToggle?.querySelector(".theme-icon")

    // Apply saved theme
    document.documentElement.setAttribute("data-theme", this.theme)
    if (themeIcon) {
      themeIcon.textContent = this.theme === "dark" ? "☀️" : "🌙"
    }

    themeToggle?.addEventListener("click", () => {
      this.theme = this.theme === "light" ? "dark" : "light"
      document.documentElement.setAttribute("data-theme", this.theme)
      localStorage.setItem("theme", this.theme)

      if (themeIcon) {
        themeIcon.textContent = this.theme === "dark" ? "☀️" : "🌙"
      }
    })
  }

  setupLoader() {
    const loader = document.getElementById("loader")
    if (loader) {
      // Hide loader immediately after DOM content is loaded
      setTimeout(() => {
        loader.style.opacity = "0"
        setTimeout(() => {
          loader.style.display = "none"
        }, 300)
      }, 100) // Reduced timeout for faster loading
    }
  }

  setupNavigation() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn")
    const navLinks = document.querySelector(".nav-links")

    mobileMenuBtn?.addEventListener("click", () => {
      navLinks?.classList.toggle("active")
    })

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-container")) {
        navLinks?.classList.remove("active")
      }
    })

    // Back button functionality
    const backBtn = document.getElementById("backBtn")
    backBtn?.addEventListener("click", () => {
      this.showAllSections()
    })

    const navCategoryLinks = document.querySelectorAll(".nav-link[data-category]")
    navCategoryLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const category = link.dataset.category
        this.filterByCategory(category)

        // Update active nav link
        document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"))
        link.classList.add("active")
      })
    })

    const footerCategoryLinks = document.querySelectorAll(".footer-link[data-category]")
    footerCategoryLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const category = link.dataset.category
        this.filterByCategory(category)
        window.scrollTo({ top: 0, behavior: "smooth" })
      })
    })
  }

  setupSearch() {
    const searchInput = document.getElementById("searchInput")
    let searchTimeout

    searchInput?.addEventListener("input", (e) => {
      clearTimeout(searchTimeout)
      searchTimeout = setTimeout(() => {
        this.performSearch(e.target.value)
      }, 300)
    })
  }

  performSearch(query) {
    if (!query.trim()) {
      this.renderContent()
      return
    }

    const filteredPosts = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase()) ||
        post.category.toLowerCase().includes(query.toLowerCase()),
    )

    this.renderFilteredPosts(filteredPosts, `Search results for "${query}"`)
  }

  setupSlider() {
    const slidesContainer = document.getElementById("slides")
    const sliderDots = document.getElementById("sliderDots")
    const prevBtn = document.getElementById("prevBtn")
    const nextBtn = document.getElementById("nextBtn")

    if (!slidesContainer) return

    // Use sliderImages from data.js
    sliderImages.forEach((slide, index) => {
      const slideElement = document.createElement("div")
      slideElement.className = "slide"
      slideElement.innerHTML = `
                <img src="${slide.url}" alt="${slide.title}" loading="${index === 0 ? "eager" : "lazy"}">
                <div class="slide-overlay">
                    <h2 class="slide-title">${slide.title}</h2>
                    <p class="slide-description">${slide.description}</p>
                </div>
            `
      slidesContainer.appendChild(slideElement)
    })

    // Create dots
    sliderImages.forEach((_, index) => {
      const dot = document.createElement("button")
      dot.className = `dot ${index === 0 ? "active" : ""}`
      dot.setAttribute("aria-label", `Go to slide ${index + 1}`)
      dot.addEventListener("click", () => this.goToSlide(index))
      sliderDots?.appendChild(dot)
    })

    this.slides = document.querySelectorAll(".slide")
    this.dots = document.querySelectorAll(".dot")

    // Navigation buttons
    prevBtn?.addEventListener("click", () => this.previousSlide())
    nextBtn?.addEventListener("click", () => this.nextSlide())

    // Auto-play
    this.startAutoPlay()

    // Pause on hover
    const sliderContainer = document.querySelector(".slider-container")
    sliderContainer?.addEventListener("mouseenter", () => this.pauseAutoPlay())
    sliderContainer?.addEventListener("mouseleave", () => this.startAutoPlay())

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") this.previousSlide()
      if (e.key === "ArrowRight") this.nextSlide()
    })
  }

  goToSlide(index) {
    this.currentSlide = index
    this.updateSlider()
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length
    this.updateSlider()
  }

  previousSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1
    this.updateSlider()
  }

  updateSlider() {
    const slidesContainer = document.getElementById("slides")
    if (slidesContainer) {
      slidesContainer.style.transform = `translateX(-${this.currentSlide * 100}%)`
    }

    // Update dots
    this.dots?.forEach((dot, index) => {
      dot.classList.toggle("active", index === this.currentSlide)
    })
  }

  startAutoPlay() {
    if (this.isAutoPlaying && this.slides.length > 1) {
      this.autoPlayInterval = setInterval(() => {
        this.nextSlide()
      }, 5000)
    }
  }

  pauseAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval)
      this.autoPlayInterval = null
    }
  }

  setupCategoryFilters() {
    const categoryCards = document.querySelectorAll("[data-category]")

    categoryCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        e.preventDefault()
        const category = card.dataset.category
        this.filterByCategory(category)
      })
    })
  }

  filterByCategory(category) {
    const filteredPosts = posts.filter((post) => post.category === category)
    this.showCategorySection(category, filteredPosts)
  }

  showCategorySection(category, filteredPosts) {
    // Hide all main sections
    const sectionsToHide = [
      ".hero-slider",
      ".categories-nav",
      ".featured-section",
      ".latest-section",
      ".trending-section",
      ".editors-picks",
    ]

    sectionsToHide.forEach((selector) => {
      const section = document.querySelector(selector)
      if (section) section.style.display = "none"
    })

    // Show category section
    const categorySection = document.getElementById("categoryPostsSection")
    const categoryTitle = document.getElementById("categoryTitle")
    const categoryPosts = document.getElementById("categoryPosts")

    if (categorySection && categoryTitle && categoryPosts) {
      categorySection.style.display = "block"
      categoryTitle.textContent = `${category} Articles`
      categoryPosts.innerHTML = filteredPosts.map((post) => this.createPostCard(post)).join("")
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  showAllSections() {
    // Show all main sections
    const sectionsToShow = [
      ".hero-slider",
      ".categories-nav",
      ".featured-section",
      ".latest-section",
      ".trending-section",
      ".editors-picks",
    ]

    sectionsToShow.forEach((selector) => {
      const section = document.querySelector(selector)
      if (section) section.style.display = "block"
    })

    // Hide category section
    const categorySection = document.getElementById("categoryPostsSection")
    if (categorySection) categorySection.style.display = "none"

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  setupNewsletterForm() {
    const newsletterForms = document.querySelectorAll("#newsletterForm, #footerNewsletterForm, #mainNewsletterForm")

    newsletterForms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault()
        const email = form.querySelector('input[type="email"]').value

        // Simulate newsletter subscription
        this.showNotification("🎉 Thank you for subscribing to TrendBola!", "success")
        form.reset()
      })
    })
  }

  setupLoadMore() {
    const loadMoreBtn = document.getElementById("loadMoreBtn")
    loadMoreBtn?.addEventListener("click", () => {
      this.currentPage++
      this.renderLatestPosts(true)
    })
  }

  renderContent() {
    if (this.isHomePage()) {
      this.renderEditorsPicks()
      this.renderFeaturedPosts()
      this.renderLatestPosts()
      this.renderTrendingPosts()
    } else if (this.isArticlePage()) {
      this.renderArticlePage()
    }
  }

  renderEditorsPicks() {
    const container = document.getElementById("editorsPicks")
    if (!container) return

    const editorsPicks = posts.filter((post) => post.featured).slice(0, 3)

    container.innerHTML = editorsPicks
      .map((post, index) => {
        const isMain = index === 0
        return `
        <a href="article.html?id=${post.id}" class="post-card ${isMain ? "editor-pick-main" : ""}">
          <img src="${post.image}" alt="${post.title}" class="post-image" loading="lazy">
          <div class="post-content">
            <div class="post-category">${post.category}</div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-excerpt">${post.content.substring(0, isMain ? 150 : 80)}...</p>
            <div class="post-meta">
              <span class="post-date">📅 ${new Date(post.date).toLocaleDateString()}</span>
              <span>👤 ${post.author}</span>
            </div>
          </div>
        </a>
      `
      })
      .join("")
  }

  renderFeaturedPosts() {
    const container = document.getElementById("featuredPosts")
    if (!container) return

    const featuredPosts = posts.filter((post) => post.featured).slice(0, 3)
    container.innerHTML = featuredPosts.map((post) => this.createPostCard(post)).join("")
  }

  renderLatestPosts(append = false) {
    const container = document.getElementById("latestPosts")
    const loadMoreBtn = document.getElementById("loadMoreBtn")
    if (!container) return

    const sortedPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date))
    const startIndex = append ? (this.currentPage - 1) * this.postsPerPage : 0
    const endIndex = this.currentPage * this.postsPerPage
    const postsToShow = sortedPosts.slice(startIndex, endIndex)

    const newContent = postsToShow.map((post) => this.createPostCard(post)).join("")

    if (append) {
      container.innerHTML += newContent
    } else {
      container.innerHTML = newContent
    }

    // Hide load more button if no more posts
    if (loadMoreBtn) {
      loadMoreBtn.style.display = endIndex >= sortedPosts.length ? "none" : "block"
    }
  }

  renderTrendingPosts() {
    const container = document.getElementById("trendingPosts")
    if (!container) return

    const trendingPosts = posts.filter((post) => post.trending).slice(0, 3)
    container.innerHTML = trendingPosts.map((post) => this.createPostCard(post)).join("")
  }

  renderFilteredPosts(filteredPosts, title) {
    const section = document.querySelector(".latest-section")
    if (!section) return

    const sectionTitle = section.querySelector(".section-title")
    const container = section.querySelector(".posts-grid")

    if (sectionTitle && container) {
      sectionTitle.textContent = title
      container.innerHTML =
        filteredPosts.length > 0
          ? filteredPosts.map((post) => this.createPostCard(post)).join("")
          : '<p style="text-align: center; color: var(--text-muted);">No posts matching your search.</p>'
    }
  }

  renderArticlePage() {
    const urlParams = new URLSearchParams(window.location.search)
    const postId = Number.parseInt(urlParams.get("id"))
    const post = posts.find((p) => p.id === postId)

    if (!post) {
      this.showNotification("Article not found", "error")
      return
    }

    this.renderArticleContent(post)
    this.renderSuggestedPosts(post)
    this.setupShareButtons(post)
    this.setupComments(postId)
    this.generateTableOfContents()
  }

  renderArticleContent(post) {
    const container = document.getElementById("articleContent")
    if (!container) return

    const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })

    const enhancedContent = this.enhanceArticleContent(post.content)

    container.innerHTML = `
            <header class="article-header">
                <div class="article-category">${post.category}</div>
                <h1 class="article-title">${post.title}</h1>
                <div class="article-meta">
                    <span class="article-author">By ${post.author}</span>
                    <span>•</span>
                    <span class="article-date">${formattedDate}</span>
                    <span>•</span>
                    <span class="reading-time">${this.calculateReadingTime(post.content)} min read</span>
                </div>
            </header>
            <img src="${post.image}" alt="${post.title}" class="article-image">
            <div class="article-body">
                ${enhancedContent}
            </div>
        `

    document.title = `${post.title} - TrendBola`
  }

  enhanceArticleContent(content) {
    const paragraphs = content.split(". ")
    let enhancedContent = ""

    paragraphs.forEach((paragraph, index) => {
      if (index === 0) {
        enhancedContent += `<p class="lead">${paragraph}.</p>`
      } else if (index % 3 === 0 && index < paragraphs.length - 1) {
        enhancedContent += `<h3>Key Insights</h3><p>${paragraph}.`
      } else {
        enhancedContent += ` ${paragraph}${index < paragraphs.length - 1 ? "." : ""}`
        if (index % 3 === 2 || index === paragraphs.length - 1) {
          enhancedContent += "</p>"
        }
      }
    })

    return enhancedContent
  }

  calculateReadingTime(content) {
    const wordsPerMinute = 200
    const wordCount = content.split(" ").length
    return Math.ceil(wordCount / wordsPerMinute)
  }

  renderSuggestedPosts(currentPost) {
    const container = document.getElementById("suggestedPosts")
    if (!container) return

    const relatedPosts = posts
      .filter((post) => post.category === currentPost.category && post.id !== currentPost.id)
      .slice(0, 3)

    if (relatedPosts.length < 3) {
      const otherPosts = posts
        .filter((post) => post.id !== currentPost.id && !relatedPosts.includes(post))
        .slice(0, 3 - relatedPosts.length)
      relatedPosts.push(...otherPosts)
    }

    container.innerHTML = relatedPosts.map((post) => this.createPostCard(post)).join("")
  }

  setupShareButtons(post) {
    const currentUrl = encodeURIComponent(window.location.href)
    const title = encodeURIComponent(post.title)
    const text = encodeURIComponent(`Check out this article: ${post.title}`)

    const shareTwitter = document.getElementById("shareTwitter")
    const shareLinkedIn = document.getElementById("shareLinkedIn")
    const shareFacebook = document.getElementById("shareFacebook")
    const copyLink = document.getElementById("copyLink")

    if (shareTwitter) {
      shareTwitter.href = `https://twitter.com/intent/tweet?text=${text}&url=${currentUrl}`
    }

    if (shareLinkedIn) {
      shareLinkedIn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`
    }

    if (shareFacebook) {
      shareFacebook.href = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`
    }

    copyLink?.addEventListener("click", async (e) => {
      e.preventDefault()
      try {
        await navigator.clipboard.writeText(window.location.href)
        this.showNotification("Link copied to clipboard!", "success")
      } catch (err) {
        this.showNotification("Failed to copy link", "error")
      }
    })
  }

  setupComments(postId) {
    const commentForm = document.getElementById("commentForm")
    const commentsList = document.getElementById("commentsList")
    const storageKey = `comments_${postId}`

    if (!commentForm || !commentsList) return

    const comments = JSON.parse(localStorage.getItem(storageKey)) || []
    this.renderComments(comments, commentsList)

    commentForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const name = document.getElementById("commentName").value
      const email = document.getElementById("commentEmail").value
      const text = document.getElementById("commentText").value

      const newComment = {
        id: Date.now(),
        name,
        email,
        text,
        date: new Date().toISOString(),
      }

      comments.unshift(newComment)
      localStorage.setItem(storageKey, JSON.stringify(comments))

      this.renderComments(comments, commentsList)
      commentForm.reset()

      this.showNotification("Comment posted successfully!", "success")
    })
  }

  renderComments(comments, container) {
    if (comments.length === 0) {
      container.innerHTML =
        '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No comments yet. Be the first to share your thoughts!</p>'
      return
    }

    container.innerHTML = comments
      .map((comment) => {
        const formattedDate = new Date(comment.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })

        return `
                <div class="comment">
                    <div class="comment-header">
                        <span class="comment-author">${this.escapeHtml(comment.name)}</span>
                        <span class="comment-date">${formattedDate}</span>
                    </div>
                    <p class="comment-text">${this.escapeHtml(comment.text)}</p>
                </div>
            `
      })
      .join("")
  }

  generateTableOfContents() {
    const tocContainer = document.getElementById("tableOfContents")
    const articleBody = document.querySelector(".article-body")

    if (!tocContainer || !articleBody) return

    const headings = articleBody.querySelectorAll("h2, h3, h4")

    if (headings.length === 0) {
      tocContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 0.875rem;">No headings found</p>'
      return
    }

    const tocItems = Array.from(headings)
      .map((heading, index) => {
        const id = `heading-${index}`
        heading.id = id

        return `
                <a href="#${id}" class="toc-item" data-heading="${id}">
                    ${heading.textContent}
                </a>
            `
      })
      .join("")

    tocContainer.innerHTML = tocItems

    const tocLinks = tocContainer.querySelectorAll(".toc-item")
    tocLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const targetId = link.getAttribute("href").substring(1)
        const targetElement = document.getElementById(targetId)

        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" })
        }
      })
    })
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in")
        }
      })
    }, observerOptions)

    const elementsToObserve = document.querySelectorAll(".post-card, .category-card, .sidebar-section")
    elementsToObserve.forEach((el) => observer.observe(el))
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `notification notification-${type}`
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === "success" ? "var(--accent-color)" : type === "error" ? "var(--danger-color)" : "var(--primary-color)"};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform var(--transition-normal);
            max-width: 300px;
            font-size: 0.875rem;
            font-weight: 500;
        `

    notification.textContent = message
    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.transform = "translateX(0)"
    }, 100)

    setTimeout(() => {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => {
        document.body.removeChild(notification)
      }, 300)
    }, 3000)
  }

  escapeHtml(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
  }

  createPostCard(post) {
    const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })

    return `
      <a href="article.html?id=${post.id}" class="post-card">
        <img src="${post.image}" alt="${post.title}" class="post-image" loading="lazy">
        <div class="post-content">
          <div class="post-category">${post.category}</div>
          <h3 class="post-title">${post.title}</h3>
          <p class="post-excerpt">${post.content.substring(0, 120)}...</p>
          <div class="post-meta">
            <span class="post-date">📅 ${formattedDate}</span>
            <span>👤 ${post.author}</span>
          </div>
        </div>
      </a>
    `
  }
}

// Initialize the blog when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.modernBlog = new ModernBlog()
})

// Handle page visibility changes for auto-play
document.addEventListener("visibilitychange", () => {
  const blog = window.modernBlog
  if (blog) {
    if (document.hidden) {
      blog.pauseAutoPlay()
    } else {
      blog.startAutoPlay()
    }
  }
})
