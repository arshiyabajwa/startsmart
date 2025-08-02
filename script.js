function generateIdea() {
    const topic = document.getElementById('topicInput').value.toLowerCase();
    let idea = '';

    if (topic === 'education') {
        idea = 'Adaptive learning platform for school curriculums.';
    } else if (topic === 'finance') {
        idea = 'AI-driven budgeting and savings assistant app.';
    } else if (topic === 'health') {
        idea = 'Virtual wellness coach powered by AI.';
    } else if (topic === 'fashion') {
        idea = 'AI stylist app that suggests outfits based on mood and weather.';
    } else {
        idea = 'Try entering education, finance, health, or fashion.';
    }

    document.getElementById('output').innerText = '💡 Startup Idea: ' + idea;
}
else if (topic === 'travel') {
    idea = 'AI itinerary planner that adjusts in real-time.';
} else if (topic === 'gaming') {
    idea = 'AI game tester that finds bugs before launch.';
}
<input type="text" id="topicInput" placeholder="Ask me anything...">
<button onclick="generateIdea()">Send</button>
<div id="output"></div>
function chat() {
    const input = document.getElementById("chatInput").value.toLowerCase();
    const output = document.getElementById("chatOutput");

    let response = "";

    if (input.includes("how to start a business")) {
        response = "🧠 Tip: Start by identifying a problem to solve, validate your idea, then build an MVP.";
    } else if (input.includes("funding") || input.includes("investors")) {
        response = "💸 Try angel investors or crowdfunding platforms like StartSmart to pitch your idea.";
    } else if (input.includes("hi") || input.includes("hello")) {
        response = "👋 Hello! Ask me about business, startups, or anything.";
    } else {
        response = "🤖 Sorry, I’m still learning. Try asking about business tips or startup ideas.";
    }

    output.innerText = response;
}
function chat() {
    const input = document.getElementById("chatInput").value.toLowerCase();
    const output = document.getElementById("chatOutput");

    let response;

    if (input.includes("how to start a business")) {
        response = "🧠 Start by identifying a problem, validating it with users, and building a prototype.";
    } else if (input.includes("funding") || input.includes("investor")) {
        response = "💰 Consider angel investors, VCs, crowdfunding or platforms like StartSmart.";
    } else if (input.includes("hello") || input.includes("hi")) {
        response = "👋 Hey there! Ask me about startups, business ideas, or anything you like.";
    } else if (input.includes("marketing")) {
        response = "📣 Use social media, content marketing, and partnerships to grow your startup.";
    } else {
        response = "🤖 I'm learning! Try asking about business, funding, marketing, or startup ideas.";
    }

    output.innerText = response;
}