const fs = require('fs');
const HTMLtoDOCX = require('html-to-docx');

const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Project Report</title>
</head>
<body>
    <h1 style="text-align: center;">Project Report: AI-Powered Product Price Comparison Platform</h1>

    <h2>1. Abstract</h2>
    <p>The AI-Powered Product Price Comparison Platform is a modern web application designed to help consumers make informed purchasing decisions. By aggregating product prices from various major e-commerce retailers, the system provides real-time pricing data and highlights the best deals. In addition to price comparison, the platform features a simulated AI chatbot assistant that analyzes product URLs to generate comprehensive summaries of user reviews and identifies the typical target audience for the product. This project aims to streamline the online shopping experience by saving users time and money while providing valuable insights into product quality and suitability.</p>

    <h2>2. Introduction</h2>
    <p>With the exponential growth of e-commerce, consumers are often overwhelmed by the sheer volume of choices and the variance in prices across different platforms. It is time-consuming to manually check multiple websites to find the best deal or to sift through hundreds of reviews to understand a product's true value. This project introduces a centralized solution: a responsive, full-stack price comparison application. It not only aggregates prices but also integrates AI-driven insights to summarize product sentiment, bridging the gap between cost analysis and quality assurance.</p>

    <h2>3. Problem Statement</h2>
    <p>Online shoppers face significant friction when trying to find the best price for a product across numerous retailers. Furthermore, understanding the general consensus of a product requires reading through extensive customer reviews, which is tedious and prone to bias. There is a lack of integrated tools that simultaneously offer multi-store price comparisons and instantaneous qualitative analysis of products based on their specific URLs.</p>

    <h2>4. Objective / Scope</h2>
    <p>The primary objectives of this project are:</p>
    <ul>
      <li>To develop a user-friendly, responsive web application for searching and comparing product prices across top retailers.</li>
      <li>To implement an AI assistant (chatbot) capable of parsing product URLs and returning summarized review sentiments and target audience demographics.</li>
      <li>To provide a scalable architecture using the MERN stack that can be extended with live web scraping APIs in the future.</li>
    </ul>
    <p>The scope encompasses the design and development of the frontend UI, the backend RESTful APIs, the simulated AI logic for the chatbot, and the database schema for storing product and store data.</p>

    <h2>5. Methodology</h2>

    <h3>5.1 Proposed Solution</h3>
    <p>The proposed solution is a full-stack web application. The frontend allows users to search for products, view detailed comparison tables, and interact with a floating AI chatbot. The backend serves product data from a NoSQL database and processes chat messages. When a user pastes a URL into the chatbot, the backend uses pattern matching to determine the product category and returns tailored insights regarding pros, cons, overall sentiment, and the ideal buyer persona.</p>

    <h3>5.2 System Architecture</h3>
    <p>The system follows a client-server architecture built on the MERN stack:</p>
    <ul>
      <li><strong>Client (Frontend):</strong> Built with React.js (via Vite), React Router for navigation, and pure CSS for styling. It handles UI rendering, state management, and asynchronous API calls using Axios.</li>
      <li><strong>Server (Backend):</strong> Built with Node.js and Express.js. It exposes RESTful endpoints for product retrieval, searching, filtering, and chat processing.</li>
      <li><strong>Database:</strong> MongoDB is used to store product documents, including nested arrays for store prices and ratings. Mongoose ODM is used for data modeling.</li>
    </ul>

    <h3>5.3 Software Requirement Specifications</h3>
    <ul>
      <li><strong>Frontend Stack:</strong> React 18, Vite, React Router DOM, Axios, React Icons, Vanilla CSS.</li>
      <li><strong>Backend Stack:</strong> Node.js, Express.js, Mongoose, CORS, Dotenv.</li>
      <li><strong>Database:</strong> MongoDB (local or Atlas).</li>
      <li><strong>Development Tools:</strong> Visual Studio Code, Git, NPM.</li>
    </ul>

    <h2>6. Results</h2>
    <p>The project successfully delivers a highly responsive and visually appealing web interface. Users can search through various tech categories (Smartphones, Laptops, Headphones, etc.) and instantly view price differences. The integrated chatbot successfully detects product URLs and dynamically generates accurate, categorized review summaries based on the product type (e.g., Apple vs. Android devices, Laptops, Audio gear). The system operates with low latency and provides a seamless user experience.</p>

    <h2>7. Conclusion</h2>
    <p>The AI-Powered Product Price Comparison Platform effectively addresses the challenges of modern online shopping. By combining quantitative data (price comparisons) with qualitative insights (AI review summaries), it empowers users to make faster, more informed purchasing decisions. The modular architecture ensures that the platform is easily extensible, allowing for future integrations such as live web scraping, real LLM API connections (e.g., Google Gemini), and user authentication.</p>
</body>
</html>
`;

(async () => {
    try {
        const fileBuffer = await HTMLtoDOCX(htmlContent, null, {
            table: { row: { cantSplit: true } },
            footer: true,
            pageNumber: true,
        });

        fs.writeFileSync('Project_Report.docx', fileBuffer);
        console.log('Project_Report.docx created successfully!');
    } catch (error) {
        console.error('Error generating document:', error);
    }
})();
