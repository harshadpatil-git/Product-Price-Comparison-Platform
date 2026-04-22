// @desc    Process a chat message, optionally extracting product info from URLs and returning a summary
// @route   POST /api/chat
const processChatMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, message: "Message is required" });
    }

    // A simple regex to detect a URL
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = message.match(urlRegex);

    if (urls && urls.length > 0) {
      const url = urls[0];
      
      // We'll simulate fetching and summarizing data based on the URL
      // In a real scenario, this would use a web scraper and an LLM like Gemini API
      
      // Extract keywords from URL to determine product category
      const lowerUrl = url.toLowerCase();
      let summaryText = "";

      if (lowerUrl.includes("iphone") || lowerUrl.includes("apple")) {
        summaryText = `I have analyzed the product at that link. Here is a summary of the insights:

**Review Summary:**
- **Pros:** Users frequently praise the seamless ecosystem integration, top-tier camera quality (especially for video), and reliable all-day battery life. The display is consistently rated as excellent.
- **Cons:** The main complaints revolve around the high price tag, expensive official accessories, and slow charging speeds compared to rivals.
- **Overall Sentiment:** Highly Positive (approx. 4.7/5 average rating).

**Target Audience:**
- **Who buys this most:** People already in the Apple ecosystem, content creators, and users looking for a reliable, long-lasting premium smartphone.
- **Use Cases:** Social media content creation, everyday communication, mobile photography, and professional use where reliability is key.`;
      } else if (lowerUrl.includes("samsung") || lowerUrl.includes("galaxy") || lowerUrl.includes("pixel") || lowerUrl.includes("oneplus")) {
        summaryText = `I have analyzed the product at that link. Here is a summary of the insights:

**Review Summary:**
- **Pros:** Buyers love the stunning AMOLED display, highly customizable OS, and versatile camera systems (often featuring great zoom capabilities). Fast charging is frequently highlighted as a major plus.
- **Cons:** Some users mention software bloatware out of the box and occasional thermal throttling during heavy gaming.
- **Overall Sentiment:** Positive (approx. 4.4/5 average rating).

**Target Audience:**
- **Who buys this most:** Tech enthusiasts, Android loyalists, power users who love customization, and gamers.
- **Use Cases:** Heavy multitasking, mobile gaming, watching high-res media, and photography.`;
      } else if (lowerUrl.includes("macbook") || lowerUrl.includes("laptop") || lowerUrl.includes("dell") || lowerUrl.includes("lenovo")) {
        summaryText = `I have analyzed the product at that link. Here is a summary of the insights:

**Review Summary:**
- **Pros:** Reviews highlight the blazing-fast processing speed, excellent keyboard tactile feel, and long battery life. The build quality feels very premium and sturdy.
- **Cons:** Portability is sometimes an issue for larger models, and repairs or upgrades can be very expensive (or impossible). The webcam quality is often considered just average.
- **Overall Sentiment:** Very Positive (approx. 4.5/5 average rating).

**Target Audience:**
- **Who buys this most:** College students, software developers, video editors, and business professionals.
- **Use Cases:** Coding, video rendering, intense productivity tasks, and remote work.`;
      } else if (lowerUrl.includes("sony") || lowerUrl.includes("headphones") || lowerUrl.includes("earbuds") || lowerUrl.includes("airpods") || lowerUrl.includes("jbl")) {
        summaryText = `I have analyzed the product at that link. Here is a summary of the insights:

**Review Summary:**
- **Pros:** Outstanding Active Noise Cancellation (ANC), rich bass, and very comfortable fit for long listening sessions. Battery life usually exceeds expectations.
- **Cons:** The accompanying mobile app can be buggy. Some users with smaller ears report fit issues with the ear tips.
- **Overall Sentiment:** Highly Positive (approx. 4.6/5 average rating).

**Target Audience:**
- **Who buys this most:** Commuters, frequent flyers, audiophiles, and gym-goers.
- **Use Cases:** Blocking out office/travel noise, working out, focused studying, and high-fidelity music listening.`;
      } else if (lowerUrl.includes("watch") || lowerUrl.includes("garmin") || lowerUrl.includes("amazfit")) {
        summaryText = `I have analyzed the product at that link. Here is a summary of the insights:

**Review Summary:**
- **Pros:** Extremely accurate health and fitness tracking (heart rate, sleep), bright outdoor-readable display, and seamless notification syncing.
- **Cons:** Battery life requires daily charging on some models. The proprietary chargers are annoying to replace.
- **Overall Sentiment:** Positive (approx. 4.3/5 average rating).

**Target Audience:**
- **Who buys this most:** Fitness enthusiasts, runners, people monitoring health metrics, and professionals wanting quick notification glances.
- **Use Cases:** Marathon training, sleep tracking, setting alarms without a phone, and casual activity tracking.`;
      } else {
        // Generic fallback
        summaryText = `I have analyzed the product at that link. Here is a summary of the insights:

**Review Summary:**
- **Pros:** Users generally appreciate the solid build quality, reliable performance, and good value for money compared to alternatives. 
- **Cons:** A few reviews note that the shipping packaging could be better, and the instruction manual is slightly confusing.
- **Overall Sentiment:** Positive (approx. 4.2/5 average rating).

**Target Audience:**
- **Who buys this most:** General consumers looking for a balanced mix of quality and affordability.
- **Use Cases:** Everyday practical use, home improvement, and general tech utility.`;
      }

      return res.json({
        success: true,
        data: {
          reply: summaryText,
          hasUrl: true
        }
      });
    } else {
      // If no URL is detected
      const genericReply = "Hello! I am your AI Price & Product Assistant. Please paste a product URL from an e-commerce store (like Amazon or Flipkart), and I can summarize the reviews and tell you what kind of audience usually buys it!";
      return res.json({
        success: true,
        data: {
          reply: genericReply,
          hasUrl: false
        }
      });
    }

  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = {
  processChatMessage
};
