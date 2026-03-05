const scrollContent = document.getElementById("added-scroll-content");

// Clone the entire inner HTML of the scroll content
// This creates a second identical set of images
const scrollItems = scrollContent.innerHTML;
scrollContent.innerHTML += scrollItems;

// Optional: Adjust speed based on the number of images
const totalImages = scrollContent.querySelectorAll("img").length;
const animationDuration = totalImages * 3; // 3 seconds per image
scrollContent.style.animationDuration = `${animationDuration}s`;
