// Step 1: Gather user info using prompt()
const userName = prompt('Please enter your name:');
const userColor = prompt('What is your favorite color?');

// Step 2: Get confirmation using confirm()
const proceed = confirm('Would you like to create a personalized welcome page?');

// Step 3: Find our content container
const contentContainer = document.getElementById('content-container');

let htmlContent;

// Step 4: Generate the page based on the user's choice
if (proceed) {
  // If the user clicks 'OK', create a custom page
  htmlContent = `
    <h1 style="color: black;">Welcome, ${userName}!</h1>
    <p>We've created a special page just for you.</p>
    <p>Your favorite color is: <span style="color: ${userColor}; font-weight: bold;">${userColor}</span></p>
  `;
} else {
  // If the user clicks 'Cancel', display a default message
  htmlContent = `
    <h1>Page Not Created</h1>
    <p>You chose not to create a personalized page. Have a great day!</p>
  `;
}

// Set the HTML content of our container. This is a non-destructive action.
contentContainer.innerHTML = htmlContent;

// Step 5: Provide a final notice using alert()
alert('Page generation is complete!');
